"""会話の AI が、その会話のプロジェクトを作り、読み、変えるツールのテスト"""

import asyncio
import json
from collections.abc import Callable, Iterator
from contextlib import closing
from pathlib import Path
from typing import Any
from uuid import UUID

import pytest
from quri_chat_core.domain.value_objects.thread_id import ThreadId

from quri_desktop_backend.chat.dependencies import SINGLE_USER
from quri_desktop_backend.chat.sqlite_thread_repository import SqliteThreadRepository
from quri_desktop_backend.project.repository import ProjectRepository
from quri_desktop_backend.project.tools import MAX_GOAL_LENGTH, MAX_THEME_LENGTH, ProjectTools
from quri_desktop_backend.storage.database import open_database

NewThread = Callable[[], ThreadId]


@pytest.fixture
def repo(tmp_path: Path) -> Iterator[ProjectRepository]:
    with closing(open_database(tmp_path / "db.sqlite")) as conn:
        yield ProjectRepository(conn)


@pytest.fixture
def new_thread(tmp_path: Path) -> Iterator[NewThread]:
    with closing(open_database(tmp_path / "db.sqlite")) as conn:
        threads = SqliteThreadRepository(conn)
        yield lambda: asyncio.run(threads.create_thread(SINGLE_USER, "会話")).id


@pytest.fixture
def tools(repo: ProjectRepository, new_thread: NewThread) -> ProjectTools:
    return ProjectTools(repo=repo, thread_id=new_thread())


def _refused(result: str, reason: str) -> None:
    body: dict[str, Any] = json.loads(result)
    assert (body["status"], body["reason"]) == ("refused", reason)
    assert body["message"].startswith("変更していません: ")


def test_プロジェクトのない会話では_ないと返す(tools: ProjectTools) -> None:
    assert json.loads(tools.read_project()) == {"status": "no_project"}


def test_作ったプロジェクトを_同じ会話で読める(
    tools: ProjectTools, repo: ProjectRepository
) -> None:
    created = json.loads(tools.create_project(" 短歌の生成\n", "短歌を 10 首作る"))

    [listed] = repo.list_projects()
    assert created == {
        "status": "saved",
        "project_id": str(listed.id),
        "theme": "短歌の生成",
        "goal": "短歌を 10 首作る",
    }
    assert json.loads(tools.read_project()) == {
        "status": "found",
        "theme": "短歌の生成",
        "goal": "短歌を 10 首作る",
    }


@pytest.mark.parametrize("goal", [None, "  "])
def test_目標が決まっていなくても_テーマだけで作れる(tools: ProjectTools, goal: str | None) -> None:
    assert json.loads(tools.create_project("短歌の生成", goal))["goal"] is None


def test_ほかの会話のプロジェクトは_読めず変えられない(
    tools: ProjectTools, repo: ProjectRepository, new_thread: NewThread
) -> None:
    tools.create_project("短歌の生成", None)
    other = ProjectTools(repo=repo, thread_id=new_thread())

    assert json.loads(other.read_project()) == {"status": "no_project"}
    _refused(other.update_project("鳥の鳴き声の分類", None), "no_project")
    assert json.loads(tools.read_project())["theme"] == "短歌の生成"


def test_プロジェクトのある会話では_新しく作らず断る(
    tools: ProjectTools, repo: ProjectRepository
) -> None:
    tools.create_project("短歌の生成", None)

    _refused(tools.create_project("鳥の鳴き声の分類", None), "already_in_project")

    assert [project.theme for project in repo.list_projects()] == ["短歌の生成"]


@pytest.mark.parametrize(
    ("changes", "theme", "goal"),
    [
        ({"theme": "俳句の生成"}, "俳句の生成", "短歌を 10 首作る"),
        ({"goal": "短歌を 1 首作る"}, "短歌の生成", "短歌を 1 首作る"),
        ({"goal": ""}, "短歌の生成", None),
        ({"theme": "俳句の生成", "goal": "俳句を作る"}, "俳句の生成", "俳句を作る"),
    ],
)
def test_渡したほうだけを変え_空の目標は決まっていないものにする(
    tools: ProjectTools,
    repo: ProjectRepository,
    changes: dict[str, str],
    theme: str,
    goal: str | None,
) -> None:
    created = json.loads(tools.create_project("短歌の生成", "短歌を 10 首作る"))

    updated = json.loads(tools.update_project(**changes))

    assert updated == {**created, "theme": theme, "goal": goal}
    assert [(p.theme, p.goal) for p in repo.list_projects()] == [(theme, goal)]


def test_別の会話で目標だけを変えても_先に変えたテーマが残る(
    tools: ProjectTools, repo: ProjectRepository
) -> None:
    project_id = UUID(json.loads(tools.create_project("短歌の生成", "1 首作る"))["project_id"])
    thread_id = repo.create_thread(project_id, "別の会話")
    assert thread_id is not None
    other = ProjectTools(repo=repo, thread_id=thread_id)
    other.read_project()

    tools.update_project(theme="俳句の生成")
    other.update_project(goal="10 句作る")

    assert json.loads(tools.read_project()) == {
        "status": "found",
        "theme": "俳句の生成",
        "goal": "10 句作る",
    }


def test_変えるものがなければ断る(tools: ProjectTools) -> None:
    tools.create_project("短歌の生成", None)

    _refused(tools.update_project(), "nothing_to_change")


@pytest.mark.parametrize(
    ("theme", "goal", "reason"),
    [
        (" \n", "短歌を 10 首作る", "empty_theme"),
        ("あ" * (MAX_THEME_LENGTH + 1), None, "too_long"),
        ("短歌の生成", "あ" * (MAX_GOAL_LENGTH + 1), "too_long"),
    ],
)
def test_空のテーマや長すぎる文は断り_何も変えない(
    tools: ProjectTools, repo: ProjectRepository, theme: str, goal: str | None, reason: str
) -> None:
    _refused(tools.create_project(theme, goal), reason)
    assert repo.list_projects() == ()

    tools.create_project("鳥の鳴き声の分類", None)
    _refused(tools.update_project(theme, goal), reason)
    assert json.loads(tools.read_project())["theme"] == "鳥の鳴き声の分類"


def test_上限ちょうどの長さは保存できる(tools: ProjectTools) -> None:
    result = tools.create_project("あ" * MAX_THEME_LENGTH, "い" * MAX_GOAL_LENGTH)

    assert json.loads(result)["status"] == "saved"
