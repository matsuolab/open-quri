"""プロジェクトの一覧・詳細と、プロジェクトの中に会話を作る API のテスト"""

import json
from collections.abc import AsyncIterator
from contextlib import closing
from pathlib import Path
from sqlite3 import IntegrityError
from typing import Any
from uuid import uuid4

import pytest
from fastapi import FastAPI
from httpx import ASGITransport, AsyncClient
from pydantic_ai.messages import ModelMessage, ToolReturnPart
from pydantic_ai.models.function import AgentInfo, DeltaToolCall, FunctionModel

from quri_desktop_backend import local_api
from quri_desktop_backend.local_files.folders import LocalFolders
from quri_desktop_backend.storage.database import open_database

THEME = {"theme": "短歌の生成", "goal": "短歌を 10 首作る"}


async def _model(
    messages: list[ModelMessage], _info: AgentInfo
) -> AsyncIterator[str | dict[int, DeltaToolCall]]:
    """「テーマは」で始まる質問ではプロジェクトを作り、ほかの質問では read_project の結果をそのまま答える"""
    last = messages[-1].parts[-1]
    if isinstance(last, ToolReturnPart):
        yield str(last.content)
    elif str(getattr(last, "content", "")).startswith("テーマは"):
        yield {0: DeltaToolCall(name="create_project", json_args=json.dumps(THEME))}
    else:
        yield {0: DeltaToolCall(name="read_project", json_args="{}")}


async def _no_cloud(_path: str) -> dict[str, Any] | None:
    return None


async def _no_check(_source: str) -> dict[str, Any]:
    return {}


@pytest.fixture(autouse=True)
def _answer_without_chatgpt(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("QURI_DESKTOP_DATA_DIR", str(tmp_path / "app-data"))
    monkeypatch.setattr(
        local_api,
        "OpenAIResponsesModel",
        lambda *_args, **_kwargs: FunctionModel(stream_function=_model),
    )


def _client(tmp_path: Path) -> AsyncClient:
    app: FastAPI = local_api.create_local_api(
        data_dir=tmp_path / "local-api",
        cloud_get=_no_cloud,
        slide_check=_no_check,
        html_check=_no_check,
        local_folders=LocalFolders(tmp_path / "local-folders.json"),
    )
    return AsyncClient(transport=ASGITransport(app=app), base_url="http://quri")


@pytest.fixture
async def client(tmp_path: Path) -> AsyncIterator[AsyncClient]:
    async with _client(tmp_path) as client:
        yield client


async def _ask(client: AsyncClient, message: str, thread_id: str | None = None) -> str:
    body = {"message": message, "request_token": str(uuid4())}
    response = await client.post(
        "/v1/chat", json=body if thread_id is None else {**body, "thread_id": thread_id}
    )
    assert response.status_code == 200
    return response.text


async def _last_answer(client: AsyncClient, thread_id: str) -> str:
    thread = (await client.get(f"/v1/threads/{thread_id}")).json()
    return thread["messages"][-1]["content"]


async def test_会話でテーマを話すと_その会話の入ったプロジェクトができる(
    client: AsyncClient,
) -> None:
    assert (await client.get("/v1/projects")).json() == {"items": []}

    stream = await _ask(client, "テーマは短歌の生成です")

    # 作ったことを、学ぶ人が画面で確かめられる
    assert "create_project" in stream
    [item] = (await client.get("/v1/projects")).json()["items"]
    [thread] = (await client.get("/v1/threads")).json()["threads"]
    assert item["theme"] == THEME["theme"]
    assert (await client.get(f"/v1/projects/{item['id']}")).json() == {
        "id": item["id"],
        **THEME,
        "threads": [{"id": thread["id"], "title": "テーマは短歌の生成です"}],
    }


async def test_プロジェクトの中に作った会話で_再起動した後もAIがテーマと目標を読める(
    tmp_path: Path,
) -> None:
    async with _client(tmp_path) as client:
        await _ask(client, "テーマは短歌の生成です")

    async with _client(tmp_path) as client:
        [item] = (await client.get("/v1/projects")).json()["items"]
        created = await client.post(
            f"/v1/projects/{item['id']}/threads", json={"message": "教材を作って"}
        )
        assert created.status_code == 201
        thread_id = created.json()["id"]
        await _ask(client, "教材を作って", thread_id)

        assert json.loads(await _last_answer(client, thread_id)) == {"status": "found", **THEME}
        project = (await client.get(f"/v1/projects/{item['id']}")).json()
        # 新しく話した会話を先に並べる
        assert [thread["title"] for thread in project["threads"]] == [
            "教材を作って",
            "テーマは短歌の生成です",
        ]


async def test_プロジェクトの外の会話では_AIはテーマを読めない(client: AsyncClient) -> None:
    await _ask(client, "テーマは短歌の生成です")
    await _ask(client, "教材を作って")

    outside = (await client.get("/v1/threads")).json()["threads"][0]
    assert outside["title"] == "教材を作って"
    assert json.loads(await _last_answer(client, outside["id"])) == {"status": "no_project"}


async def test_新しく作ったプロジェクトを先に並べる(client: AsyncClient) -> None:
    await _ask(client, "テーマは短歌の生成です")
    await _ask(client, "テーマは短歌の生成です")

    items = (await client.get("/v1/projects")).json()["items"]
    threads = (await client.get("/v1/threads")).json()["threads"]
    newest = (await client.get(f"/v1/projects/{items[0]['id']}")).json()
    assert len(items) == 2
    assert newest["threads"][0]["id"] == threads[0]["id"]


async def test_ないプロジェクトは_404を返し会話を作らない(client: AsyncClient) -> None:
    missing = f"/v1/projects/{uuid4()}"

    assert (await client.get(missing)).status_code == 404
    response = await client.post(f"{missing}/threads", json={"message": "教材を作って"})

    assert response.status_code == 404
    assert (await client.get("/v1/threads")).json()["threads"] == []


@pytest.mark.parametrize("message", ["", "あ" * 10_001])
async def test_チャットで送れない長さの質問では_会話を作らない(
    client: AsyncClient, message: str
) -> None:
    await _ask(client, "テーマは短歌の生成です")
    [item] = (await client.get("/v1/projects")).json()["items"]

    response = await client.post(f"/v1/projects/{item['id']}/threads", json={"message": message})

    assert response.status_code == 422
    assert len((await client.get("/v1/threads")).json()["threads"]) == 1


async def test_プロジェクトに入れられなければ_会話も残さない(
    client: AsyncClient, tmp_path: Path
) -> None:
    await _ask(client, "テーマは短歌の生成です")
    [item] = (await client.get("/v1/projects")).json()["items"]
    with closing(open_database(tmp_path / "local-api" / "db.sqlite")) as conn, conn:
        conn.execute(
            "CREATE TRIGGER refuse_joining BEFORE UPDATE OF project_id ON threads "
            "BEGIN SELECT RAISE(ABORT, 'refused'); END"
        )
        conn.execute(
            "CREATE TRIGGER refuse_creating BEFORE INSERT ON threads "
            "WHEN NEW.project_id IS NOT NULL BEGIN SELECT RAISE(ABORT, 'refused'); END"
        )

    with pytest.raises(IntegrityError):
        await client.post(f"/v1/projects/{item['id']}/threads", json={"message": "教材を作って"})

    assert len((await client.get("/v1/threads")).json()["threads"]) == 1
