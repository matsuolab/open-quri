"""メモ API ルート（メモの種類は付箋だけ）"""

from datetime import UTC, datetime
from uuid import UUID

from fastapi import APIRouter, HTTPException, Response, status
from fastapi.responses import JSONResponse
from py_models import (
    Annotation,
    CreateNotePageReference,
    CreateNoteRequest,
    MaterialDetail,
    Note,
    NotePageReference,
    UpdateNoteRequest,
)
from py_models.generated.models import FileType

from src.application.catalog import CatalogService
from src.application.notes import Note as StoredNote
from src.application.notes import NoteIdConflictError, NoteNotFoundError, NotePage
from src.presentation.rest.dependencies import CatalogServiceDep, NoteRepoDep

router = APIRouter(tags=["annotations"])


async def _get_visible_material(catalog: CatalogService, material_id: UUID) -> MaterialDetail:
    material = await catalog.get_material(material_id)
    if material is None or not material.visible:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Material not found: {material_id}",
        )
    return material


def _to_note_page(material: MaterialDetail, page: CreateNotePageReference) -> NotePage:
    if (
        material.file_type != FileType.pdf
        or material.document is None
        or material.document.id != page.document_id
    ):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail="page には、この教材の PDF のドキュメントを指定してください",
        )
    return NotePage(document_id=page.document_id, page_number=page.page_number)


def _to_contract(note: StoredNote) -> Note:
    return Note(
        id=note.id,
        kind="note",
        body=note.body,
        page=(
            NotePageReference(document_id=note.page.document_id, page_number=note.page.page_number)
            if note.page is not None
            else None
        ),
        created_at=note.created_at,
    )


@router.get("/v1/materials/{material_id}/annotations")
async def list_material_annotations(
    material_id: UUID, catalog: CatalogServiceDep, repo: NoteRepoDep
) -> list[Annotation]:
    """教材に書いたメモの一覧を取得する（作成日時の新しい順）"""
    await _get_visible_material(catalog, material_id)
    return [Annotation(root=_to_contract(n)) for n in await repo.list_by_material(material_id)]


@router.post(
    "/v1/materials/{material_id}/notes",
    status_code=status.HTTP_201_CREATED,
    response_model=Note,
)
async def create_material_note(
    material_id: UUID,
    request: CreateNoteRequest,
    response: Response,
    catalog: CatalogServiceDep,
    repo: NoteRepoDep,
) -> Note | JSONResponse:
    """教材に付箋を作成する。同じ ID の再送には既存の付箋を 200 で返す"""
    material = await _get_visible_material(catalog, material_id)
    try:
        note, created = await repo.create(
            StoredNote(
                id=request.id,
                material_id=material_id,
                body=request.body.root,
                page=_to_note_page(material, request.page) if request.page is not None else None,
                created_at=datetime.now(UTC),
            )
        )
    except NoteIdConflictError:
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={
                "detail": f"Note id is already in use: {request.id}",
                "error_code": "annotation_id_conflict",
            },
        )
    if not created:
        response.status_code = status.HTTP_200_OK
    return _to_contract(note)


@router.patch("/v1/notes/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
async def update_note(note_id: UUID, request: UpdateNoteRequest, repo: NoteRepoDep) -> None:
    """付箋の本文を更新する"""
    try:
        await repo.update_body(note_id, request.body.root)
    except NoteNotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e)) from e


@router.delete("/v1/notes/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_note(note_id: UUID, repo: NoteRepoDep) -> None:
    """付箋を削除する"""
    try:
        await repo.delete(note_id)
    except NoteNotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e)) from e
