"""付箋を chat.sqlite に保存する

表は infrastructure/chat_db.py が作る。
"""

import asyncio
import sqlite3
from collections.abc import Callable
from datetime import datetime
from threading import Lock
from typing import Any, TypeVar
from uuid import UUID

from src.application.notes import Note, NoteIdConflictError, NoteNotFoundError, NotePage

Result = TypeVar("Result")

_COLUMNS = "id, material_id, body, document_id, page_number, created_at"


def _row_to_note(row: sqlite3.Row) -> Note:
    note_id, material_id, body, document_id, page_number, created_at = row
    return Note(
        id=UUID(note_id),
        material_id=UUID(material_id),
        body=body,
        page=(
            NotePage(document_id=UUID(document_id), page_number=page_number)
            if document_id is not None
            else None
        ),
        created_at=datetime.fromisoformat(created_at),
    )


class SqliteNoteRepository:
    """付箋の読み書き。

    接続はほかのリポジトリと共有しない。共有すると、途中のトランザクションを互いに確定してしまう。
    """

    def __init__(self, conn: sqlite3.Connection):
        self._conn = conn
        self._connection_lock = Lock()

    async def _run(self, operation: Callable[..., Result], *args: Any) -> Result:
        return await asyncio.to_thread(self._run_locked, operation, *args)

    def _run_locked(self, operation: Callable[..., Result], *args: Any) -> Result:
        with self._connection_lock, self._conn:
            return operation(*args)

    async def list_by_material(self, material_id: UUID) -> list[Note]:
        """教材の付箋を、作成日時の新しい順（同時刻は ID の昇順）で返す"""
        return await self._run(self._list_by_material_sync, material_id)

    async def create(self, note: Note) -> tuple[Note, bool]:
        """付箋を作成し、保存されている付箋と、新しく作ったかどうかを返す。

        同じ ID の付箋がこの教材にあれば、再送とみなして上書きせずに既存の付箋を返す。

        Raises:
            NoteIdConflictError: ID が別の教材の付箋で使われている
        """
        return await self._run(self._create_sync, note)

    async def update_body(self, note_id: UUID, body: str) -> None:
        """
        Raises:
            NoteNotFoundError: 付箋が存在しない
        """
        await self._run(self._update_body_sync, note_id, body)

    async def delete(self, note_id: UUID) -> None:
        """
        Raises:
            NoteNotFoundError: 付箋が存在しない
        """
        await self._run(self._delete_sync, note_id)

    def _list_by_material_sync(self, material_id: UUID) -> list[Note]:
        rows = self._conn.execute(
            f"SELECT {_COLUMNS} FROM notes WHERE material_id = ? ORDER BY created_at DESC, id ASC",
            (str(material_id),),
        ).fetchall()
        return [_row_to_note(row) for row in rows]

    def _create_sync(self, note: Note) -> tuple[Note, bool]:
        cursor = self._conn.execute(
            f"INSERT INTO notes ({_COLUMNS}) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (id) DO NOTHING",
            (
                str(note.id),
                str(note.material_id),
                note.body,
                str(note.page.document_id) if note.page else None,
                note.page.page_number if note.page else None,
                # 桁数をそろえないと、文字列での並べ替えが日時の順にならない
                note.created_at.isoformat(timespec="microseconds"),
            ),
        )
        if cursor.rowcount == 1:
            return note, True

        row = self._conn.execute(
            f"SELECT {_COLUMNS} FROM notes WHERE id = ?", (str(note.id),)
        ).fetchone()
        existing = _row_to_note(row)
        if existing.material_id != note.material_id:
            raise NoteIdConflictError(note.id)
        return existing, False

    def _update_body_sync(self, note_id: UUID, body: str) -> None:
        cursor = self._conn.execute("UPDATE notes SET body = ? WHERE id = ?", (body, str(note_id)))
        if cursor.rowcount == 0:
            raise NoteNotFoundError(note_id)

    def _delete_sync(self, note_id: UUID) -> None:
        cursor = self._conn.execute("DELETE FROM notes WHERE id = ?", (str(note_id),))
        if cursor.rowcount == 0:
            raise NoteNotFoundError(note_id)
