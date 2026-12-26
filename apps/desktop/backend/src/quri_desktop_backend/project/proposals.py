"""AI が会話の中に出したプロジェクトの案を、デスクトップ版の DB に保存する。受け入れると、プロジェクトを作る"""

import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager
from dataclasses import dataclass
from datetime import UTC, datetime
from enum import Enum, auto
from threading import Lock
from typing import Literal
from uuid import UUID, uuid4

from quri_chat_core.domain.value_objects.thread_id import ThreadId


@dataclass(frozen=True)
class Unaccepted:
    """まだ受け入れていない提案

    open は返事待ち、dismissed は見送ったもの、closed は同じ会話の別の提案からプロジェクトを作ったもの。
    """

    status: Literal["open", "dismissed", "closed"]


@dataclass(frozen=True)
class Accepted:
    """受け入れて、プロジェクトを作った提案"""

    project_id: UUID


@dataclass(frozen=True)
class Proposal:
    """プロジェクトの案と、学ぶ人の返事"""

    id: UUID
    theme: str
    goal: str | None
    state: Unaccepted | Accepted


class NotProposed(Enum):
    """提案を出さなかった理由"""

    ALREADY_IN_PROJECT = auto()
    DISMISSED = auto()


class ProposalClosedError(Exception):
    """会話がもうプロジェクトに入っているので、返事を変えられない"""


_SELECT = """
SELECT pp.id AS row_id, pp.thread_id, pp.external_id, pp.theme, pp.goal, pp.dismissed,
       p.external_id AS project_external_id, t.project_id IS NOT NULL AS thread_in_project
FROM project_proposals pp
JOIN threads t ON t.id = pp.thread_id
LEFT JOIN projects p ON p.id = pp.project_id
"""


def _to_proposal(row: sqlite3.Row) -> Proposal:
    state: Unaccepted | Accepted
    if row["project_external_id"] is not None:
        state = Accepted(project_id=UUID(row["project_external_id"]))
    elif row["thread_in_project"]:
        state = Unaccepted("closed")
    else:
        state = Unaccepted("dismissed" if row["dismissed"] else "open")
    return Proposal(id=UUID(row["external_id"]), theme=row["theme"], goal=row["goal"], state=state)


class ProposalRepository:
    """conn を会話やプロジェクトの保存と分ける理由は、ProjectRepository と同じ"""

    def __init__(self, conn: sqlite3.Connection) -> None:
        self._conn = conn
        self._lock = Lock()

    @contextmanager
    def _writing(self) -> Iterator[None]:
        """確かめてから書き終えるまで、ほかの接続に書かせない（続けて押されても、プロジェクトを 2 つ作らない）"""
        with self._lock, self._conn:
            self._conn.execute("BEGIN IMMEDIATE")
            yield

    def propose(
        self, thread_id: ThreadId, *, theme: str, goal: str | None
    ) -> Proposal | NotProposed:
        """会話に提案を出す。学ぶ人が見送った会話には、もう出さない

        前の提案にも返事できるままにする。質問を編集した回答が失敗すると、画面は編集前の枝に戻り、
        新しい提案は見えなくなるため。
        """
        with self._writing():
            thread = self._conn.execute(
                "SELECT id, project_id FROM threads WHERE external_id = ?", (str(thread_id.value),)
            ).fetchone()
            if thread["project_id"] is not None:
                return NotProposed.ALREADY_IN_PROJECT
            standing = self._standing_of_thread(thread_id)
            if standing is not None and standing.state == Unaccepted("dismissed"):
                return NotProposed.DISMISSED
            proposal = Proposal(id=uuid4(), theme=theme, goal=goal, state=Unaccepted("open"))
            self._conn.execute(
                "INSERT INTO project_proposals (external_id, thread_id, theme, goal, created_at) "
                "VALUES (?, ?, ?, ?, ?)",
                (str(proposal.id), thread["id"], theme, goal, datetime.now(UTC).isoformat()),
            )
        return proposal

    def standing_of_thread(self, thread_id: ThreadId) -> Proposal | None:
        """会話での提案のうち、見送ったものがあればそれを、なければ最後に出したものを返す"""
        with self._lock:
            return self._standing_of_thread(thread_id)

    def get(self, proposal_id: UUID) -> Proposal | None:
        with self._lock:
            return self._get(proposal_id)

    def accept(self, proposal_id: UUID, *, theme: str, goal: str | None) -> Proposal | None:
        """渡したテーマと目標でプロジェクトを作り、提案の出た会話を入れる。提案がなければ None を返す

        提案の内容も、作ったときのものに置き換える。もう受け入れていれば、何も作らず、置き換えない。

        Raises:
            ProposalClosedError: 会話が、別の提案から作ったプロジェクトに入っている場合
        """
        with self._writing():
            row = self._find(proposal_id)
            if row is None:
                return None
            proposal = _to_proposal(row)
            if isinstance(proposal.state, Accepted):
                return proposal
            if proposal.state.status == "closed":
                raise ProposalClosedError
            project_id = uuid4()
            created = self._conn.execute(
                "INSERT INTO projects (external_id, theme, goal, created_at) VALUES (?, ?, ?, ?)",
                (str(project_id), theme, goal, datetime.now(UTC).isoformat()),
            )
            self._conn.execute(
                "UPDATE threads SET project_id = ? WHERE id = ?",
                (created.lastrowid, row["thread_id"]),
            )
            self._conn.execute(
                "UPDATE project_proposals SET project_id = ?, theme = ?, goal = ?, dismissed = 0 "
                "WHERE id = ?",
                (created.lastrowid, theme, goal, row["row_id"]),
            )
            return self._get(proposal_id)

    def dismiss(self, proposal_id: UUID) -> Proposal | None:
        """提案を見送る。提案がなければ None を返す

        Raises:
            ProposalClosedError: 会話がもうプロジェクトに入っている場合
        """
        with self._writing():
            row = self._find(proposal_id)
            if row is None:
                return None
            if _to_proposal(row).state not in (Unaccepted("open"), Unaccepted("dismissed")):
                raise ProposalClosedError
            self._conn.execute(
                "UPDATE project_proposals SET dismissed = 1 WHERE id = ?", (row["row_id"],)
            )
            return self._get(proposal_id)

    def _get(self, proposal_id: UUID) -> Proposal | None:
        row = self._find(proposal_id)
        return None if row is None else _to_proposal(row)

    def _find(self, proposal_id: UUID) -> sqlite3.Row | None:
        return self._conn.execute(
            _SELECT + "WHERE pp.external_id = ?", (str(proposal_id),)
        ).fetchone()

    def _standing_of_thread(self, thread_id: ThreadId) -> Proposal | None:
        row = self._conn.execute(
            _SELECT + "WHERE t.external_id = ? ORDER BY pp.dismissed DESC, pp.id DESC LIMIT 1",
            (str(thread_id.value),),
        ).fetchone()
        return None if row is None else _to_proposal(row)
