"""付箋（教材に書くメモ）のモデル"""

from dataclasses import dataclass
from datetime import datetime
from uuid import UUID


@dataclass(frozen=True)
class NotePage:
    """記入時に表示していた PDF のドキュメントとページ番号"""

    document_id: UUID
    page_number: int


@dataclass(frozen=True)
class Note:
    id: UUID
    material_id: UUID
    body: str
    page: NotePage | None
    created_at: datetime


class NoteIdConflictError(Exception):
    """付箋の ID が別の教材の付箋で使われている"""

    def __init__(self, note_id: UUID):
        super().__init__(f"Note id is already in use: {note_id}")


class NoteNotFoundError(Exception):
    def __init__(self, note_id: UUID):
        super().__init__(f"Note not found: {note_id}")
