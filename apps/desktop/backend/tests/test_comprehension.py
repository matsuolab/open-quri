"""理解度チェックを出すツールと、回答から「できた」「まだ」を求める API のテスト"""

import asyncio
import json
from collections.abc import Callable, Iterator, Sequence
from contextlib import closing
from pathlib import Path
from typing import Any
from uuid import UUID, uuid4

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic_ai import RunContext
from pydantic_ai.messages import ModelMessage, ModelResponse, ToolCallPart
from pydantic_ai.models.function import AgentInfo, FunctionModel
from pydantic_ai.usage import RunUsage
from quri_chat_core.domain.value_objects.thread_id import ThreadId

from quri_desktop_backend.comprehension import api
from quri_desktop_backend.comprehension.repository import ComprehensionRepository
from quri_desktop_backend.comprehension.tools import (
    MAX_TEXT_LENGTH,
    ComprehensionTools,
    QuestionInput,
)
from quri_desktop_backend.project.proposals import Proposal, ProposalRepository
from quri_desktop_backend.project.repository import ProjectContent, ProjectRepository
from quri_desktop_backend.storage.database import open_database

SPLIT = "データを分ける理由を説明できる"
OVERFIT = "過学習を見分けられる"

# 問題を確かめる AI の代わり。渡された問題（番号、問題文、選択肢）から、判断を返す
Review = Callable[[dict[str, Any]], dict[str, Any]]


def _question(text: str, skill: str = SPLIT, **changes: Any) -> QuestionInput:
    return QuestionInput.model_validate(
        {
            "skill": skill,
            "text": text,
            "correct_choice": "正しい",
            "wrong_choices": [
                {"text": "誤り1", "misconception": "誤解1"},
                {"text": "誤り2", "misconception": "誤解2"},
            ],
            "explanation": f"{text}の解説",
            **changes,
        }
    )


THREE = [_question("問1"), _question("問2"), _question("問3", OVERFIT)]


def _agree(_question: dict[str, Any]) -> dict[str, Any]:
    return {"correct_choices": ["正しい"], "problem": None}


class Harness:
    """1 つのプロジェクトに入った会話で、ツールと API を使う"""

    def __init__(self, path: Path, *, in_project: bool = True) -> None:
        self._conn = open_database(path)
        self.repo = ComprehensionRepository(self._conn)
        self.review: Review = _agree
        self.reviewed: list[str] = []
        proposals = ProposalRepository(self._conn)
        self.thread_id = ThreadId(value=uuid4())
        with self._conn:
            self._conn.execute(
                "INSERT INTO threads (external_id, created_at, updated_at) VALUES (?, '', '')",
                (str(self.thread_id.value),),
            )
        if in_project:
            content = ProjectContent(title="機械学習", goal=None, description=None)
            proposal = proposals.propose(self.thread_id, content)
            assert isinstance(proposal, Proposal)
            proposals.accept(proposal.id, content)
        self.tools = ComprehensionTools(
            repo=self.repo, projects=ProjectRepository(self._conn), thread_id=self.thread_id
        )
        app = FastAPI()
        app.state.comprehension_repo = self.repo
        app.include_router(api.router)
        self.client = TestClient(app)

    def close(self) -> None:
        self._conn.close()

    def start(self, questions: Sequence[QuestionInput] = THREE) -> dict[str, Any]:
        def reviewer(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
            prompt = str(messages[0].parts[0].content)  # type: ignore[union-attr]
            self.reviewed.append(prompt)
            judgements = [
                {"number": given["number"], **self.review(given)} for given in json.loads(prompt)
            ]
            [output] = info.output_tools
            return ModelResponse([ToolCallPart(output.name, {"response": judgements})])

        ctx = RunContext(deps=None, model=FunctionModel(reviewer), usage=RunUsage())
        return json.loads(asyncio.run(self.tools.start_comprehension_check(ctx, list(questions))))

    def check(self, check_id: str) -> dict[str, Any]:
        response = self.client.get(f"/v1/comprehension-checks/{check_id}")
        assert response.status_code == 200
        return response.json()

    def answer(self, check_id: str, index: int, choice: str | None) -> dict[str, Any]:
        """index 番目の問題に、選択肢の文で答える（None は「分からない」）"""
        question = self.check(check_id)["questions"][index]
        response = self.client.post(
            f"/v1/comprehension-checks/{check_id}/questions/{question['id']}/answer",
            json={"selected": None if choice is None else question["choices"].index(choice)},
        )
        assert response.status_code == 200
        return response.json()

    def skills(self) -> dict[str, dict[str, Any]]:
        return {skill["name"]: skill for skill in json.loads(self.tools.read_skills())["skills"]}


@pytest.fixture
def harness(tmp_path: Path) -> Iterator[Harness]:
    with closing(Harness(tmp_path / "db.sqlite")) as harness:
        yield harness


def _statuses(check: dict[str, Any]) -> dict[str, str]:
    return {skill["name"]: skill["status"] for skill in check["skills"]}


def test_出した問題は_答えるまで正解と解説を渡さない(harness: Harness) -> None:
    started = harness.start()

    assert (started["status"], started["question_count"]) == ("asked", 3)
    assert started["skills"] == [SPLIT, OVERFIT]
    response = harness.client.get(f"/v1/comprehension-checks/{started['check_id']}")
    questions = response.json()["questions"]
    assert [question["text"] for question in questions] == ["問1", "問2", "問3"]
    assert all(question["answer"] is None for question in questions)
    assert sorted(questions[0]["choices"]) == ["正しい", "誤り1", "誤り2"]
    assert "解説" not in response.text
    assert "誤解" not in response.text


def test_答えると_その問題だけに正解と解説が付く(harness: Harness) -> None:
    check_id = harness.start()["check_id"]

    first, second, _ = harness.answer(check_id, 0, "誤り1")["questions"]

    assert first["answer"] == {
        "selected": first["choices"].index("誤り1"),
        "correct": first["choices"].index("正しい"),
        "explanation": "問1の解説",
    }
    assert second["answer"] is None


def test_違う問題に続けて_2_回正解すると_できたになる(harness: Harness) -> None:
    check_id = harness.start()["check_id"]

    assert _statuses(harness.answer(check_id, 0, "正しい")) == {
        SPLIT: "not_yet",
        OVERFIT: "not_yet",
    }
    assert _statuses(harness.answer(check_id, 1, "正しい")) == {SPLIT: "can_do", OVERFIT: "not_yet"}
    # 1 問だけの正解では、できたにしない
    assert _statuses(harness.answer(check_id, 2, "正しい"))[OVERFIT] == "not_yet"


def test_次のチェックで状態が変わっても_前のチェックの結果は変わらない(harness: Harness) -> None:
    first = harness.start()["check_id"]
    for index, choice in enumerate(["正しい", "誤り2", "正しい"]):
        harness.answer(first, index, choice)
    assert harness.skills()[SPLIT]["status"] == "not_yet"

    second = harness.start([_question("問4"), _question("問5"), _question("問6", OVERFIT)])[
        "check_id"
    ]
    for index in range(3):
        harness.answer(second, index, "正しい")

    assert _statuses(harness.check(second)) == {SPLIT: "can_do", OVERFIT: "can_do"}
    assert _statuses(harness.check(first)) == {SPLIT: "not_yet", OVERFIT: "not_yet"}

    third = harness.start([_question("問7"), _question("問8"), _question("問9")])["check_id"]
    assert _statuses(harness.answer(third, 0, "誤り1")) == {SPLIT: "not_yet"}
    assert harness.skills()[OVERFIT]["status"] == "can_do"


def test_AIは_まだの理由と_もう出した問題を読める(harness: Harness) -> None:
    check_id = harness.start()["check_id"]
    harness.answer(check_id, 0, "誤り2")
    harness.answer(check_id, 1, None)

    assert harness.skills() == {
        SPLIT: {
            "name": SPLIT,
            "status": "not_yet",
            "mistakes": [
                {"question": "問1", "misconception": "誤解2"},
                {"question": "問2", "misconception": None},
            ],
            "asked": ["問1", "問2"],
        },
        OVERFIT: {"name": OVERFIT, "status": "not_answered", "mistakes": [], "asked": ["問3"]},
    }


def test_もう答えた問題への_2_回目の回答は記録しない(harness: Harness) -> None:
    check_id = harness.start()["check_id"]
    answered = harness.answer(check_id, 0, "誤り1")

    assert harness.answer(check_id, 0, "正しい") == answered


@pytest.mark.parametrize("selected", [3, -1, "1番", ...])
def test_選択肢にない回答は_422_で断り_記録しない(harness: Harness, selected: Any) -> None:
    check_id = harness.start()["check_id"]
    question = harness.check(check_id)["questions"][0]

    response = harness.client.post(
        f"/v1/comprehension-checks/{check_id}/questions/{question['id']}/answer",
        json={} if selected is ... else {"selected": selected},
    )

    assert response.status_code == 422
    assert harness.check(check_id)["questions"][0]["answer"] is None


def test_ないチェックと_ほかのチェックの問題は_404(harness: Harness) -> None:
    first = harness.start()["check_id"]
    second = harness.start([_question("問4"), _question("問5"), _question("問6")])["check_id"]
    other = harness.check(second)["questions"][0]["id"]

    assert harness.client.get(f"/v1/comprehension-checks/{uuid4()}").status_code == 404
    response = harness.client.post(
        f"/v1/comprehension-checks/{first}/questions/{other}/answer", json={"selected": 0}
    )
    assert response.status_code == 404
    assert harness.check(second)["questions"][0]["answer"] is None


def test_確かめる_AI_には_正解も解説も誤解も知らせない(harness: Harness) -> None:
    harness.start()

    [prompt] = harness.reviewed
    given = json.loads(prompt)
    assert [set(question) for question in given] == [{"number", "text", "choices"}] * 3
    assert "解説" not in prompt
    assert "誤解" not in prompt


@pytest.mark.parametrize(
    "judgement",
    [
        {"correct_choices": [], "problem": None},
        {"correct_choices": ["正しい", "誤り1"], "problem": None},
        {"correct_choices": ["誤り1"], "problem": None},
        {"problem": "条件が決まらない"},
    ],
)
def test_正解が一つに決まらない問題と_悪いところのある問題は_出さない(
    harness: Harness, judgement: dict[str, Any]
) -> None:
    harness.review = lambda q: _agree(q) | (judgement if q["text"] == "問1" else {})

    started = harness.start([*THREE, _question("問4")])

    texts = [question["text"] for question in harness.check(started["check_id"])["questions"]]
    assert texts == ["問2", "問3", "問4"]


def test_残りが_3_問に満たなければ_何も出さず_除いた理由を返す(harness: Harness) -> None:
    harness.review = lambda q: (
        _agree(q) | ({"problem": "条件が決まらない"} if q["text"] == "問1" else {})
    )

    refused = harness.start()

    assert (refused["status"], refused["reason"]) == ("refused", "rejected")
    assert refused["rejected"] == [{"text": "問1", "reason": "条件が決まらない"}]
    assert harness.skills() == {}


def test_判断の返らなかった問題は_出さない(harness: Harness) -> None:
    harness.review = lambda q: _agree(q) | ({"number": 9} if q["text"] == "問1" else {})

    assert harness.start()["reason"] == "rejected"


def test_確かめる_AI_の返事が読めなければ_何も出さずに断る(harness: Harness) -> None:
    harness.review = lambda _question: {"correct_choices": 1}

    assert harness.start()["reason"] == "not_reviewed"
    assert harness.skills() == {}


@pytest.mark.parametrize(
    "questions",
    [
        THREE[:2],
        [*THREE, *[_question(f"問{n}") for n in range(4, 7)]],
        [*THREE, _question("問1")],
        [*THREE, _question("  ")],
        [*THREE, _question("長" * (MAX_TEXT_LENGTH + 1))],
        [*THREE, _question("問4", " ")],
        [*THREE, _question("問4", wrong_choices=[])],
        [*THREE, _question("問4", correct_choice="誤り1")],
    ],
    ids=["少ない", "多い", "重なる", "空", "長い", "名前が空", "誤りがない", "同じ選択肢"],
)
def test_形の整わない問題は_確かめる前に断る(
    harness: Harness, questions: list[QuestionInput]
) -> None:
    refused = harness.start(questions)

    assert (refused["status"], refused["reason"]) == ("refused", "invalid_questions")
    assert harness.reviewed == []
    assert harness.skills() == {}


def test_もう出した問題は_出し直さない(harness: Harness) -> None:
    harness.start()

    refused = harness.start([_question("問 1"), _question("問4"), _question("問5")])

    assert refused["reason"] == "already_asked"
    assert "問 1" in refused["message"]


def test_確かめている間に同じ問題が出ていたら_二重に出さない(harness: Harness) -> None:
    def ask_meanwhile(_question: dict[str, Any]) -> dict[str, Any]:
        harness.review = _agree
        harness.start()
        return _agree(_question)

    harness.review = ask_meanwhile

    assert harness.start()["reason"] == "already_asked"
    assert harness.skills()[SPLIT]["asked"] == ["問1", "問2"]


def test_プロジェクトに入っていない会話では_始めない(tmp_path: Path) -> None:
    with closing(Harness(tmp_path / "db.sqlite", in_project=False)) as harness:
        assert harness.start()["reason"] == "no_project"
        assert json.loads(harness.tools.read_skills()) == {"status": "no_project"}


def test_回答は_アプリを開き直しても残る(tmp_path: Path) -> None:
    path = tmp_path / "db.sqlite"
    with closing(Harness(path)) as harness:
        check_id = harness.start()["check_id"]
        answered = harness.answer(check_id, 0, "正しい")

    with closing(open_database(path)) as conn:
        reopened = ComprehensionRepository(conn).get(UUID(check_id))

    assert reopened is not None
    assert [str(asked.id) for asked in reopened.questions if asked.is_correct] == [
        answered["questions"][0]["id"]
    ]
