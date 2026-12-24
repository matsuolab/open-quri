"""プロジェクトと、プロジェクトに属する会話を、デスクトップ版の DB に保存する"""

import sqlite3
from dataclasses import dataclass
from datetime import UTC, datetime
from threading import Lock
from typing import TypedDict
from uuid import UUID, uuid4

from quri_chat_core.domain.value_objects.thread_id import ThreadId


@dataclass(frozen=True)
class Project:
    """学ぶ人が取り組むテーマと、その目標（まだ決まっていなければ None）"""

    id: UUID
    theme: str
    goal: str | None


class ProjectChanges(TypedDict, total=False):
    """プロジェクトの変える項目。変えない項目は入れない（目標の None は、決まっていないものに戻す）"""

    theme: str
    goal: str | None


@dataclass(frozen=True)
class ProjectThread:
    id: UUID
    title: str


def _to_project(row: sqlite3.Row) -> Project:
    return Project(id=UUID(row["external_id"]), theme=row["theme"], goal=row["goal"])


class ProjectRepository:
    """conn は会話の保存（SqliteThreadRepository）と分ける

    AI のツールと API は別々のスレッドから呼ぶので、操作ごとに接続を排他する。会話の保存も自分の接続を
    自分で排他していて、接続を共有すると、互いの書きかけのトランザクションを確定させてしまう。
    """

    def __init__(self, conn: sqlite3.Connection) -> None:
        self._conn = conn
        self._lock = Lock()

    def create_for_thread(
        self, thread_id: ThreadId, *, theme: str, goal: str | None
    ) -> Project | None:
        """プロジェクトを作り、会話を入れる。会話がもうプロジェクトに属していれば、何も作らず None を返す"""
        project = Project(id=uuid4(), theme=theme, goal=goal)
        with self._lock, self._conn:
            # 確かめてから書き終えるまでに、ほかの接続が同じ会話を別のプロジェクトに入れないようにする
            self._conn.execute("BEGIN IMMEDIATE")
            if self._find_of_thread(thread_id) is not None:
                return None
            created = self._conn.execute(
                "INSERT INTO projects (external_id, theme, goal, created_at) VALUES (?, ?, ?, ?)",
                (str(project.id), theme, goal, datetime.now(UTC).isoformat()),
            )
            self._conn.execute(
                "UPDATE threads SET project_id = ? WHERE external_id = ?",
                (created.lastrowid, str(thread_id.value)),
            )
        return project

    def find_of_thread(self, thread_id: ThreadId) -> Project | None:
        with self._lock:
            return self._find_of_thread(thread_id)

    def update_of_thread(self, thread_id: ThreadId, changes: ProjectChanges) -> Project | None:
        """会話の属するプロジェクトの、changes にある項目だけを変える。属していなければ None を返す

        ほかの会話も同じプロジェクトを変えるので、変えない項目は、書く時点で保存されているものを残す。
        """
        with self._lock, self._conn:
            self._conn.execute("BEGIN IMMEDIATE")
            current = self._find_of_thread(thread_id)
            if current is None:
                return None
            project = Project(
                id=current.id,
                theme=changes.get("theme", current.theme),
                goal=changes.get("goal", current.goal),
            )
            self._conn.execute(
                "UPDATE projects SET theme = ?, goal = ? WHERE external_id = ?",
                (project.theme, project.goal, str(project.id)),
            )
        return project

    def list_projects(self) -> tuple[Project, ...]:
        """新しく作った順に返す"""
        with self._lock:
            rows = self._conn.execute(
                "SELECT external_id, theme, goal FROM projects ORDER BY id DESC"
            ).fetchall()
        return tuple(_to_project(row) for row in rows)

    def get(self, project_id: UUID) -> Project | None:
        with self._lock:
            row = self._conn.execute(
                "SELECT external_id, theme, goal FROM projects WHERE external_id = ?",
                (str(project_id),),
            ).fetchone()
        return None if row is None else _to_project(row)

    def create_thread(self, project_id: UUID, title: str) -> ThreadId | None:
        """プロジェクトの中に、まだ質問のない会話を作る。プロジェクトがなければ、何も作らず None を返す

        会話を作ってから入れると、間で失敗したときに、どこにも属さない空の会話が残る。
        """
        thread_id = ThreadId(value=uuid4())
        now = datetime.now(UTC).isoformat()
        with self._lock, self._conn:
            created = self._conn.execute(
                "INSERT INTO threads (external_id, title, created_at, updated_at, project_id) "
                "SELECT ?, ?, ?, ?, id FROM projects WHERE external_id = ?",
                (str(thread_id.value), title, now, now, str(project_id)),
            )
        return thread_id if created.rowcount == 1 else None

    def list_threads(self, project_id: UUID) -> tuple[ProjectThread, ...]:
        """プロジェクトに属する会話を、最後に話した順に返す（会話の一覧と同じ並び）"""
        with self._lock:
            rows = self._conn.execute(
                """
                SELECT t.external_id, t.title
                FROM threads t
                JOIN projects p ON p.id = t.project_id
                LEFT JOIN sequences s ON s.thread_id = t.id
                LEFT JOIN messages m ON m.sequence_id = s.id
                WHERE p.external_id = ?
                GROUP BY t.id
                ORDER BY COALESCE(MAX(m.sent_at), t.created_at) DESC
                """,
                (str(project_id),),
            ).fetchall()
        return tuple(ProjectThread(id=UUID(row["external_id"]), title=row["title"]) for row in rows)

    def _find_of_thread(self, thread_id: ThreadId) -> Project | None:
        row = self._conn.execute(
            "SELECT p.external_id, p.theme, p.goal FROM projects p "
            "JOIN threads t ON t.project_id = p.id WHERE t.external_id = ?",
            (str(thread_id.value),),
        ).fetchone()
        return None if row is None else _to_project(row)
