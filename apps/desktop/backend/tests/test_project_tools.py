"""会話の AI が、その会話のプロジェクトを提案し、読み、変えるツールのテスト"""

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
from quri_desktop_backend.project.proposals import Proposal, ProposalRepository, Unaccepted
from quri_desktop_backend.project.repository import Project, ProjectRepository
from quri_desktop_backend.project.tools import MAX_GOAL_LENGTH, MAX_THEME_LENGTH, ProjectTools
from quri_desktop_backend.storage.database import open_database

NewThread = Callable[[], ThreadId]
CreateProject = Callable[..., Project]


@pytest.fixture
def repo(tmp_path: Path) -> Iterator[ProjectRepository]:
    with closing(open_database(tmp_path / "db.sqlite")) as conn:
        yield ProjectRepository(conn)


@pytest.fixture
def proposals(tmp_path: Path) -> Iterator[ProposalRepository]:
    with closing(open_database(tmp_path / "db.sqlite")) as conn:
        yield ProposalRepository(conn)


@pytest.fixture
def new_thread(tmp_path: Path) -> Iterator[NewThread]:
    with closing(open_database(tmp_path / "db.sqlite")) as conn:
        threads = SqliteThreadRepository(conn)
        yield lambda: asyncio.run(threads.create_thread(SINGLE_USER, "会話")).id


@pytest.fixture
def tools(
    repo: ProjectRepository, proposals: ProposalRepository, new_thread: NewThread
) -> ProjectTools:
    return ProjectTools(repo=repo, proposals=proposals, thread_id=new_thread())


@pytest.fixture
def create_project(
    tools: ProjectTools, repo: ProjectRepository, proposals: ProposalRepository
) -> CreateProject:
    """tools の会話で提案し、学ぶ人が受け入れる"""

    def create(theme: str, goal: str | None = None) -> Project:
        proposed = json.loads(tools.propose_project(theme, goal))
        proposals.accept(UUID(proposed["proposal_id"]), theme=theme, goal=goal)
        return repo.list_projects()[0]

    return create


def _refused(result: str, reason: str) -> None:
    body: dict[str, Any] = json.loads(result)
    assert (body["status"], body["reason"]) == ("refused", reason)
    assert body["message"].startswith("変更していません: ")


def test_提案しただけでは_プロジェクトを作らない(
    tools: ProjectTools, repo: ProjectRepository, proposals: ProposalRepository
) -> None:
    proposed = json.loads(tools.propose_project(" 短歌の生成\n", "短歌を 10 首作る"))

    proposal_id = UUID(proposed["proposal_id"])
    assert proposed == {
        "status": "proposed",
        "proposal_id": str(proposal_id),
        "theme": "短歌の生成",
        "goal": "短歌を 10 首作る",
    }
    assert proposals.get(proposal_id) == Proposal(
        id=proposal_id, theme="短歌の生成", goal="短歌を 10 首作る", state=Unaccepted("open")
    )
    assert repo.list_projects() == ()


def test_提案を受け入れると_同じ会話でプロジェクトを読める(
    tools: ProjectTools, create_project: CreateProject
) -> None:
    create_project("短歌の生成", "短歌を 10 首作る")

    assert json.loads(tools.read_project()) == {
        "status": "found",
        "theme": "短歌の生成",
        "goal": "短歌を 10 首作る",
    }


@pytest.mark.parametrize("goal", [None, "  "])
def test_目標が決まっていなくても_テーマだけで提案できる(
    tools: ProjectTools, goal: str | None
) -> None:
    assert json.loads(tools.propose_project("短歌の生成", goal))["goal"] is None


def test_プロジェクトのない会話では_出した提案と返事を読める(
    tools: ProjectTools, proposals: ProposalRepository
) -> None:
    assert json.loads(tools.read_project()) == {"status": "no_project", "proposal": None}

    proposed = json.loads(tools.propose_project("短歌の生成"))
    content = {"theme": "短歌の生成", "goal": None}
    assert json.loads(tools.read_project())["proposal"] == {"status": "open", **content}

    proposals.dismiss(UUID(proposed["proposal_id"]))
    assert json.loads(tools.read_project())["proposal"] == {"status": "dismissed", **content}


def test_見送った会話では_後から出た提案が残っていても_もう提案できない(
    tools: ProjectTools, proposals: ProposalRepository
) -> None:
    first = json.loads(tools.propose_project("短歌の生成"))
    tools.propose_project("短歌の分類")
    proposals.dismiss(UUID(first["proposal_id"]))

    _refused(tools.propose_project("俳句の生成"), "dismissed")
    assert json.loads(tools.read_project())["proposal"]["status"] == "dismissed"


def test_見送っても_ほかの会話では提案できる(
    tools: ProjectTools,
    repo: ProjectRepository,
    proposals: ProposalRepository,
    new_thread: NewThread,
) -> None:
    proposed = json.loads(tools.propose_project("短歌の生成"))
    proposals.dismiss(UUID(proposed["proposal_id"]))
    other = ProjectTools(repo=repo, proposals=proposals, thread_id=new_thread())

    assert json.loads(other.propose_project("短歌の生成"))["status"] == "proposed"


def test_ほかの会話のプロジェクトや提案は_読めず変えられない(
    tools: ProjectTools,
    create_project: CreateProject,
    repo: ProjectRepository,
    proposals: ProposalRepository,
    new_thread: NewThread,
) -> None:
    create_project("短歌の生成")
    other = ProjectTools(repo=repo, proposals=proposals, thread_id=new_thread())

    assert json.loads(other.read_project()) == {"status": "no_project", "proposal": None}
    _refused(other.update_project("鳥の鳴き声の分類", None), "no_project")
    assert json.loads(tools.read_project())["theme"] == "短歌の生成"


def test_プロジェクトのある会話では_提案を断る(
    tools: ProjectTools, create_project: CreateProject
) -> None:
    create_project("短歌の生成")

    _refused(tools.propose_project("鳥の鳴き声の分類"), "already_in_project")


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
    create_project: CreateProject,
    repo: ProjectRepository,
    changes: dict[str, str],
    theme: str,
    goal: str | None,
) -> None:
    created = create_project("短歌の生成", "短歌を 10 首作る")

    updated = json.loads(tools.update_project(**changes))

    assert updated == {
        "status": "saved",
        "project_id": str(created.id),
        "theme": theme,
        "goal": goal,
    }
    assert [(p.theme, p.goal) for p in repo.list_projects()] == [(theme, goal)]


def test_別の会話で目標だけを変えても_先に変えたテーマが残る(
    tools: ProjectTools,
    create_project: CreateProject,
    repo: ProjectRepository,
    proposals: ProposalRepository,
) -> None:
    project = create_project("短歌の生成", "1 首作る")
    thread_id = repo.create_thread(project.id, "別の会話")
    assert thread_id is not None
    other = ProjectTools(repo=repo, proposals=proposals, thread_id=thread_id)
    other.read_project()

    tools.update_project(theme="俳句の生成")
    other.update_project(goal="10 句作る")

    assert json.loads(tools.read_project()) == {
        "status": "found",
        "theme": "俳句の生成",
        "goal": "10 句作る",
    }


def test_変えるものがなければ断る(tools: ProjectTools, create_project: CreateProject) -> None:
    create_project("短歌の生成")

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
    tools: ProjectTools,
    create_project: CreateProject,
    theme: str,
    goal: str | None,
    reason: str,
) -> None:
    _refused(tools.propose_project(theme, goal), reason)
    assert json.loads(tools.read_project())["proposal"] is None

    create_project("鳥の鳴き声の分類")
    _refused(tools.update_project(theme, goal), reason)
    assert json.loads(tools.read_project())["theme"] == "鳥の鳴き声の分類"


def test_上限ちょうどの長さは提案できる(tools: ProjectTools) -> None:
    result = tools.propose_project("あ" * MAX_THEME_LENGTH, "い" * MAX_GOAL_LENGTH)

    assert json.loads(result)["status"] == "proposed"
