"""教材を作る AI が、学習メモリを読むツールのテスト"""

import asyncio
import json
from collections.abc import AsyncIterator
from pathlib import Path
from typing import Any

import pytest
from httpx import ASGITransport, AsyncClient
from pydantic_ai.messages import ModelMessage
from pydantic_ai.models.function import AgentInfo, FunctionModel

from quri_desktop_backend import local_api
from quri_desktop_backend.local_files.folders import LocalFolders
from quri_desktop_backend.memory_store import MemoryRepository
from quri_desktop_backend.memory_tools import LearningMemoryTools

OVERVIEW = "# 学習メモ\n\n- [SQL](details/sql.md)\n"
SQL = "# SQL\n\n- 本人は「NULLは0と同じ」と言い換えた。\n"


@pytest.fixture
def folder(tmp_path: Path) -> Path:
    return tmp_path / ".quri"


@pytest.fixture
def tools(folder: Path, tmp_path: Path) -> LearningMemoryTools:
    return LearningMemoryTools(MemoryRepository(folder, base=tmp_path))


@pytest.fixture
def saved(folder: Path, tmp_path: Path) -> None:
    files = {"memory.md": OVERVIEW, "details/sql.md": SQL}
    MemoryRepository(folder, base=tmp_path).create(files)


@pytest.mark.usefixtures("saved")
def test_パスを省くと概要を返す(tools: LearningMemoryTools) -> None:
    assert json.loads(tools.read_learning_memory()) == {"status": "found", "content": OVERVIEW}


@pytest.mark.usefixtures("saved")
def test_概要の索引にあるパスで詳細を返す(tools: LearningMemoryTools) -> None:
    assert json.loads(tools.read_learning_memory("details/sql.md")) == {
        "status": "found",
        "content": SQL,
    }


@pytest.mark.usefixtures("saved")
@pytest.mark.parametrize(
    "path", ["details/none.md", "../secret.md", "details/../../secret.md", ".processing.json"]
)
def test_メモリの概要と詳細のほかは読ませない(
    path: str, tools: LearningMemoryTools, tmp_path: Path
) -> None:
    (tmp_path / "secret.md").write_text("秘密", encoding="utf-8")
    (tmp_path / ".quri" / ".processing.json").write_text("{}", encoding="utf-8")

    assert json.loads(tools.read_learning_memory(path))["status"] == "not_found"


def test_メモリがまだなければ_ないと返す(tools: LearningMemoryTools) -> None:
    assert json.loads(tools.read_learning_memory()) == {"status": "no_memory"}


@pytest.mark.usefixtures("saved")
def test_読めないメモリは_ないことと区別して返す(tools: LearningMemoryTools, folder: Path) -> None:
    (folder / "メモリ以外.txt").write_text("", encoding="utf-8")

    assert json.loads(tools.read_learning_memory())["status"] == "unavailable"


@pytest.mark.parametrize("enabled", [True, False])
def test_メモリが有効なときだけ_教材を作る前に読む指示とツールを渡す(
    enabled: bool, tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    # メモリの保存先は、ホームの下だけを指定できる
    monkeypatch.setattr(Path, "home", lambda: tmp_path)
    sent: list[AgentInfo] = []

    async def answer(_messages: list[ModelMessage], info: AgentInfo) -> AsyncIterator[str]:
        sent.append(info)
        yield "回答です。"

    async def model() -> FunctionModel:
        return FunctionModel(stream_function=answer)

    async def unused(*_args: object) -> dict[str, Any]:
        return {}

    async def ask() -> None:
        app = local_api.create_local_api(
            data_dir=tmp_path / "local-api",
            current_model=model,
            on_answer_failure=unused,
            cloud_get=unused,
            slide_check=unused,
            html_check=unused,
            local_folders=LocalFolders(tmp_path / "local-folders.json"),
            memory_destination=tmp_path / ".quri" if enabled else None,
        )
        async with AsyncClient(transport=ASGITransport(app=app), base_url="http://quri") as client:
            await client.post(
                "/v1/chat",
                json={
                    "message": "SQLの教材を作って",
                    "request_token": "550e8400-e29b-41d4-a716-446655440000",
                },
            )

    asyncio.run(ask())

    names = {tool.name for tool in sent[0].function_tools}
    assert ("read_learning_memory" in names) is enabled
    assert ("read_learning_memory" in (sent[0].instructions or "")) is enabled
