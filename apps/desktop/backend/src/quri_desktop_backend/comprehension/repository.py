"""理解度チェックの問題と回答を、デスクトップ版の DB に保存し、知識・スキルごとの「できた」「まだ」を求める"""

import json
import sqlite3
from collections.abc import Sequence
from dataclasses import asdict, dataclass
from datetime import UTC, datetime
from threading import Lock
from uuid import UUID, uuid4

from quri_chat_core.domain.value_objects.thread_id import ThreadId

# 選択式は当てずっぽうでも正解しうるので、違う問題に続けて正解したときだけ「できた」とする
CORRECT_ANSWERS_TO_CAN_DO = 2


@dataclass(frozen=True)
class WrongChoice:
    text: str
    misconception: str
    """これを選ぶ人がしている誤解。回答から、何を教え直せばよいかを知るために持つ"""


@dataclass(frozen=True)
class Question:
    skill: str
    """確かめる知識・スキルの名前"""
    text: str
    correct_choice: str
    wrong_choices: tuple[WrongChoice, ...]
    correct_position: int
    explanation: str

    @property
    def choices(self) -> tuple[str, ...]:
        """学ぶ人に見せる順の選択肢"""
        wrong = [choice.text for choice in self.wrong_choices]
        return (
            *wrong[: self.correct_position],
            self.correct_choice,
            *wrong[self.correct_position :],
        )

    def misconception_of(self, selected: int) -> str | None:
        """選択肢を選んだ人がしている誤解。正しい選択肢なら None"""
        if selected == self.correct_position:
            return None
        return self.wrong_choices[selected - (selected > self.correct_position)].misconception


@dataclass(frozen=True)
class Answer:
    selected: int | None
    """選んだ選択肢の位置。「分からない」なら None"""


@dataclass(frozen=True)
class AskedQuestion:
    id: UUID
    question: Question
    answer: Answer | None

    @property
    def is_correct(self) -> bool:
        return self.answer is not None and self.answer.selected == self.question.correct_position


@dataclass(frozen=True)
class CheckedSkill:
    id: UUID
    name: str
    can_do: bool


@dataclass(frozen=True)
class ComprehensionCheck:
    id: UUID
    questions: tuple[AskedQuestion, ...]
    skills: tuple[CheckedSkill, ...]


@dataclass(frozen=True)
class SkillRecord:
    """知識・スキルに、これまで出した問題（出した順）と、答えた問題（答えた順）"""

    name: str
    asked: tuple[AskedQuestion, ...]
    answered: tuple[AskedQuestion, ...]

    @property
    def can_do(self) -> bool:
        return _can_do(self.answered)


class AlreadyAskedError(Exception):
    """プロジェクトでもう出した問題がある"""

    def __init__(self, texts: Sequence[str]) -> None:
        super().__init__(texts)
        self.texts = texts


class UnknownChoiceError(Exception):
    """選択肢にない位置を選んだ"""


def same_text_key(text: str) -> str:
    """空白の入れ方だけが違う問題文を、同じ問題と見るための鍵"""
    return "".join(text.split())


def _can_do(answered: Sequence[AskedQuestion]) -> bool:
    """最後の回答で決める。「できた」の後でも、間違えれば「まだ」に戻る"""
    latest = answered[-CORRECT_ANSWERS_TO_CAN_DO:]
    return len(latest) == CORRECT_ANSWERS_TO_CAN_DO and all(q.is_correct for q in latest)


_SELECT = """
SELECT q.external_id, q.text, q.correct_choice, q.wrong_choices, q.correct_position, q.explanation,
       s.id AS skill_row_id, s.external_id AS skill_id, s.name AS skill,
       a.id AS answer_row_id, a.selected_position
FROM check_questions q
JOIN skills s ON s.id = q.skill_id
LEFT JOIN check_answers a ON a.question_id = q.id
"""


def _to_asked(row: sqlite3.Row) -> AskedQuestion:
    return AskedQuestion(
        id=UUID(row["external_id"]),
        question=Question(
            skill=row["skill"],
            text=row["text"],
            correct_choice=row["correct_choice"],
            wrong_choices=tuple(
                WrongChoice(**choice) for choice in json.loads(row["wrong_choices"])
            ),
            correct_position=row["correct_position"],
            explanation=row["explanation"],
        ),
        answer=None if row["answer_row_id"] is None else Answer(row["selected_position"]),
    )


class ComprehensionRepository:
    """conn を会話やプロジェクトの保存と分ける理由は、ProjectRepository と同じ"""

    def __init__(self, conn: sqlite3.Connection) -> None:
        self._conn = conn
        self._lock = Lock()

    def ask(self, thread_id: ThreadId, questions: Sequence[Question]) -> UUID:
        """会話に理解度チェックを出す。初めての知識・スキルは、会話のプロジェクトに足す

        Raises:
            AlreadyAskedError: プロジェクトでもう出した問題がある場合。同じ問題への正解を、2 回に数えないため
        """
        check_id = uuid4()
        now = datetime.now(UTC).isoformat()
        with self._lock, self._conn:
            self._conn.execute("BEGIN IMMEDIATE")
            thread = self._conn.execute(
                "SELECT id, project_id FROM threads WHERE external_id = ?", (str(thread_id.value),)
            ).fetchone()
            if repeated := self._repeated(thread["project_id"], questions):
                raise AlreadyAskedError(repeated)
            check = self._conn.execute(
                "INSERT INTO comprehension_checks (external_id, thread_id, created_at) "
                "VALUES (?, ?, ?)",
                (str(check_id), thread["id"], now),
            )
            for question in questions:
                self._conn.execute(
                    "INSERT INTO skills (external_id, project_id, name, created_at) "
                    "VALUES (?, ?, ?, ?) ON CONFLICT (project_id, name) DO NOTHING",
                    (str(uuid4()), thread["project_id"], question.skill, now),
                )
                self._conn.execute(
                    "INSERT INTO check_questions (external_id, check_id, skill_id, text, "
                    "correct_choice, wrong_choices, correct_position, explanation) "
                    "SELECT ?, ?, id, ?, ?, ?, ?, ? FROM skills WHERE project_id = ? AND name = ?",
                    (
                        str(uuid4()),
                        check.lastrowid,
                        question.text,
                        question.correct_choice,
                        json.dumps(
                            [asdict(choice) for choice in question.wrong_choices],
                            ensure_ascii=False,
                        ),
                        question.correct_position,
                        question.explanation,
                        thread["project_id"],
                        question.skill,
                    ),
                )
        return check_id

    def _repeated(self, project_row_id: int, questions: Sequence[Question]) -> list[str]:
        rows = self._conn.execute(
            "SELECT q.text FROM check_questions q JOIN skills s ON s.id = q.skill_id "
            "WHERE s.project_id = ?",
            (project_row_id,),
        ).fetchall()
        asked = {same_text_key(row["text"]) for row in rows}
        return [question.text for question in questions if same_text_key(question.text) in asked]

    def get(self, check_id: UUID) -> ComprehensionCheck | None:
        with self._lock:
            return self._get(check_id)

    def answer(
        self, check_id: UUID, question_id: UUID, selected: int | None
    ) -> ComprehensionCheck | None:
        """回答を記録する。もう答えた問題なら、何も変えない。チェックか問題がなければ None を返す

        Raises:
            UnknownChoiceError: 選択肢にない位置を選んだ場合
        """
        with self._lock, self._conn:
            self._conn.execute("BEGIN IMMEDIATE")
            check = self._get(check_id)
            asked = (
                next((q for q in check.questions if q.id == question_id), None) if check else None
            )
            if asked is None:
                return None
            if selected is not None and selected not in range(len(asked.question.choices)):
                raise UnknownChoiceError
            self._conn.execute(
                "INSERT INTO check_answers (question_id, selected_position, answered_at) "
                "SELECT id, ?, ? FROM check_questions WHERE external_id = ? "
                "ON CONFLICT (question_id) DO NOTHING",
                (selected, datetime.now(UTC).isoformat(), str(question_id)),
            )
            return self._get(check_id)

    def skills_of_project(self, project_id: UUID) -> tuple[SkillRecord, ...]:
        """プロジェクトの知識・スキルを、初めて問題を出した順に返す"""
        with self._lock:
            rows = self._conn.execute(
                _SELECT + "JOIN projects p ON p.id = s.project_id "
                "WHERE p.external_id = ? ORDER BY s.id, q.id",
                (str(project_id),),
            ).fetchall()
        names = dict.fromkeys(row["skill"] for row in rows)
        return tuple(_to_record(name, [r for r in rows if r["skill"] == name]) for name in names)

    def _get(self, check_id: UUID) -> ComprehensionCheck | None:
        rows = self._conn.execute(
            _SELECT + "JOIN comprehension_checks c ON c.id = q.check_id "
            "WHERE c.external_id = ? ORDER BY q.id",
            (str(check_id),),
        ).fetchall()
        if not rows:
            return None
        # 後のチェックで状態が変わっても、終えたチェックの結果は変えない
        last_answer = max((row["answer_row_id"] or 0 for row in rows), default=0)
        skills = {row["skill_row_id"]: (row["skill_id"], row["skill"]) for row in rows}
        return ComprehensionCheck(
            id=check_id,
            questions=tuple(_to_asked(row) for row in rows),
            skills=tuple(
                CheckedSkill(
                    id=UUID(skill_id), name=name, can_do=self._can_do_as_of(row_id, last_answer)
                )
                for row_id, (skill_id, name) in skills.items()
            ),
        )

    def _can_do_as_of(self, skill_row_id: int, last_answer: int) -> bool:
        rows = self._conn.execute(
            _SELECT + "WHERE s.id = ? AND a.id <= ? ORDER BY a.id", (skill_row_id, last_answer)
        ).fetchall()
        return _can_do([_to_asked(row) for row in rows])


def _to_record(name: str, rows: Sequence[sqlite3.Row]) -> SkillRecord:
    answered = [row for row in rows if row["answer_row_id"] is not None]
    answered.sort(key=lambda row: row["answer_row_id"])
    return SkillRecord(
        name=name,
        asked=tuple(_to_asked(row) for row in rows),
        answered=tuple(_to_asked(row) for row in answered),
    )
