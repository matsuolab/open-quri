"""質問したときに、AI への接続が無効になっていたと分かったときのテスト（OpenAI には接続しない）"""

import asyncio
import base64
import json
from collections.abc import Callable
from dataclasses import asdict, replace
from pathlib import Path
from typing import Any

import httpx2
import pytest
from pydantic_ai.providers.openai_chatgpt import OpenAIChatGPTCredentials

from quri_desktop_backend import server

from .fake_main_process import FakeMainProcess

CREDENTIALS = OpenAIChatGPTCredentials(
    client_id="client-1",
    access_token="access-1",
    refresh_token="refresh-1",
    id_token="id-1",
    scope="openid chatgpt.tokens.use.direct",
)
SIGNED_IN = {"chatgpt-credentials": json.dumps(asdict(CREDENTIALS))}
WITH_API_KEY = {"openai-api-key": "sk-test-1"}

# 使い終えた更新用トークンへの応答
REUSED = {
    "message": "Your refresh token has already been used to generate a new access token.",
    "type": "invalid_request_error",
    "code": "refresh_token_reused",
}

Respond = Callable[[httpx2.Request], httpx2.Response]


@pytest.fixture
def main_process(monkeypatch: pytest.MonkeyPatch, tmp_path: Path) -> FakeMainProcess:
    monkeypatch.setenv("QURI_DESKTOP_DATA_DIR", str(tmp_path))
    main = FakeMainProcess()
    monkeypatch.setattr(server, "_emit", main.receive)
    return main


@pytest.fixture
def openai(monkeypatch: pytest.MonkeyPatch) -> Callable[[Respond], None]:
    """OpenAI への要求に、渡した関数で答える"""

    def answer_with(respond: Respond) -> None:
        async def handle(
            _transport: httpx2.AsyncHTTPTransport, request: httpx2.Request
        ) -> httpx2.Response:
            return respond(request)

        monkeypatch.setattr(httpx2.AsyncHTTPTransport, "handle_async_request", handle)

    return answer_with


def _error(status: int, code: str) -> httpx2.Response:
    # SDK が待ってから送り直すとテストが遅くなるので、送り直させない
    return httpx2.Response(
        status, json={"error": {"code": code}}, headers={"x-should-retry": "false"}
    )


def _token_refused(status: int, error: str | dict[str, str]) -> Respond:
    """アクセストークンの期限が切れていて、更新も断られる"""

    def respond(request: httpx2.Request) -> httpx2.Response:
        if request.url.host == "auth.openai.com":
            return httpx2.Response(status, json={"error": error})
        return _error(401, "token_expired")

    return respond


def _unreachable(_request: httpx2.Request) -> httpx2.Response:
    raise httpx2.ConnectError("つながらない")


async def _ask(backend: server.Backend) -> None:
    body = {"message": "質問", "request_token": "550e8400-e29b-41d4-a716-446655440000"}
    await backend.http(
        lambda _event: None,
        {
            "method": "POST",
            "path": "/v1/chat",
            "headers": [["content-type", "application/json"]],
            "body": base64.b64encode(json.dumps(body).encode()).decode(),
        },
    )


async def _status(backend: server.Backend) -> dict[str, Any]:
    events: list[dict[str, Any]] = []
    await backend.status(events.append, {})
    return events[-1]


async def _ask_then_status(backend: server.Backend) -> dict[str, Any]:
    await _ask(backend)
    return await _status(backend)


@pytest.mark.parametrize(
    ("status_code", "error"),
    [
        pytest.param(400, "invalid_grant", id="文字列のエラー"),
        pytest.param(401, REUSED, id="入れ子のエラー"),
    ],
)
def test_unusable_refresh_token_asks_to_sign_in_again(
    main_process: FakeMainProcess,
    openai: Callable[[Respond], None],
    status_code: int,
    error: str | dict[str, str],
) -> None:
    """更新用トークンが使えなくなったら、トークンを捨てて接続し直しを求める。登録済みの client_id は次に使い回す"""
    main_process.stored = dict(SIGNED_IN)
    openai(_token_refused(status_code, error))

    status = asyncio.run(_ask_then_status(main_process.backend))

    assert (status["connection"], status["rejected"]) == (None, "chatgpt")
    assert main_process.connection_requests == 1
    left = OpenAIChatGPTCredentials(**json.loads(main_process.stored["chatgpt-credentials"]))
    assert left == OpenAIChatGPTCredentials(client_id="client-1", access_token="", refresh_token="")


def test_refresh_token_spent_by_interrupted_refresh_asks_to_sign_in_again(
    main_process: FakeMainProcess, openai: Callable[[Respond], None]
) -> None:
    """トークンの更新中に画面を読み込み直して、使い終えた更新用トークンだけが残っても、接続し直せる"""
    main_process.stored = dict(SIGNED_IN)
    backend = main_process.backend

    async def scenario() -> dict[str, Any]:
        asking = asyncio.create_task(_ask(backend))

        def interrupted(request: httpx2.Request) -> httpx2.Response:
            if request.url.host == "auth.openai.com":
                asking.cancel()
            return _error(401, "token_expired")

        openai(interrupted)
        await asyncio.wait([asking])
        assert asking.cancelled()
        assert main_process.stored == SIGNED_IN

        openai(_token_refused(401, REUSED))
        return await _ask_then_status(backend)

    status = asyncio.run(scenario())

    assert (status["connection"], status["rejected"]) == (None, "chatgpt")
    assert main_process.connection_requests == 1


def test_disabled_api_key_asks_to_connect_again(
    main_process: FakeMainProcess, openai: Callable[[Respond], None]
) -> None:
    """API キーが消されていたら、保存したキーを捨てて接続し直しを求める"""
    main_process.stored = dict(WITH_API_KEY)
    openai(lambda _request: _error(401, "invalid_api_key"))

    status = asyncio.run(_ask_then_status(main_process.backend))

    assert (status["connection"], status["rejected"]) == (None, "api_key")
    assert main_process.connection_requests == 1
    assert main_process.stored == {}


@pytest.mark.parametrize(
    ("stored", "respond"),
    [
        pytest.param(SIGNED_IN, _token_refused(503, "server_error"), id="更新の窓口の障害"),
        pytest.param(SIGNED_IN, _unreachable, id="chatgpt-通信できない"),
        pytest.param(
            SIGNED_IN,
            lambda _request: _error(429, "subscription_sharing_usage_limit_exceeded"),
            id="プランの利用上限",
        ),
        pytest.param(
            SIGNED_IN,
            lambda _request: _error(403, "subscription_sharing_user_not_eligible"),
            id="プランを使えないアカウント",
        ),
        pytest.param(WITH_API_KEY, _unreachable, id="api-key-通信できない"),
        pytest.param(
            WITH_API_KEY, lambda _request: _error(429, "insufficient_quota"), id="残高がない"
        ),
        pytest.param(
            WITH_API_KEY, lambda _request: _error(401, "ip_not_authorized"), id="許可のない IP"
        ),
    ],
)
def test_failure_that_reconnecting_cannot_fix_keeps_connection(
    main_process: FakeMainProcess,
    openai: Callable[[Respond], None],
    stored: dict[str, str],
    respond: Respond,
) -> None:
    """接続し直しても直らない失敗では、接続を残し、接続し直しを求めない"""
    main_process.stored = dict(stored)
    openai(respond)

    status = asyncio.run(_ask_then_status(main_process.backend))

    assert status["connection"] is not None
    assert status["rejected"] is None
    assert main_process.connection_requests == 0
    assert main_process.stored == stored


def test_late_failure_does_not_drop_connection_made_meanwhile(
    main_process: FakeMainProcess, openai: Callable[[Respond], None]
) -> None:
    """古い接続の失敗が、そのあとに作った新しい接続を捨てない"""
    main_process.stored = dict(WITH_API_KEY)
    backend = main_process.backend

    def respond(_request: httpx2.Request) -> httpx2.Response:
        # 質問に答える間に、利用者が別のキーに替えた
        backend.connection.use_api_key("sk-test-2")
        return _error(401, "invalid_api_key")

    openai(respond)

    status = asyncio.run(_ask_then_status(backend))

    assert (status["connection"], status["rejected"]) == ("api_key", None)
    assert main_process.stored == {"openai-api-key": "sk-test-2"}


def test_new_connection_clears_rejection(
    main_process: FakeMainProcess, openai: Callable[[Respond], None]
) -> None:
    """接続し直すと、前の接続が無効になったことは伝えなくなる"""
    main_process.stored = dict(SIGNED_IN)
    openai(_token_refused(400, "invalid_grant"))
    backend = main_process.backend

    async def scenario() -> dict[str, Any]:
        await _ask(backend)
        await backend.connection.use_chatgpt(replace(CREDENTIALS, refresh_token="refresh-2"))
        return await _status(backend)

    status = asyncio.run(scenario())

    assert (status["connection"], status["rejected"]) == ("chatgpt", None)
