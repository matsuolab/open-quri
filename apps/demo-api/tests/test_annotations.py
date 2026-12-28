"""メモ API（付箋の一覧・作成・更新・削除）のテスト"""

import sqlite3
from pathlib import Path
from uuid import uuid4

import pytest
from httpx import ASGITransport, AsyncClient

from src.config import AgentSettings
from src.main import create_app
from tests.conftest import FakeChatEngine


async def _material_id(client: AsyncClient, lecture_slug: str = "nn", index: int = 0) -> str:
    response = await client.get(f"/v1/courses/ml-basics/lectures/{lecture_slug}/materials")
    return response.json()[index]["id"]


async def _create_note(client: AsyncClient, material_id: str, body: str = "付箋") -> dict:
    response = await client.post(
        f"/v1/materials/{material_id}/notes", json={"id": str(uuid4()), "body": body}
    )
    assert response.status_code == 201
    return response.json()


async def _list_notes(client: AsyncClient, material_id: str) -> list[dict]:
    response = await client.get(f"/v1/materials/{material_id}/annotations")
    assert response.status_code == 200
    return response.json()


@pytest.fixture
async def pdf_material(client: AsyncClient, index_path: Path) -> dict:
    """索引を作るスクリプトは PDF を扱わないので、配布された索引と同じ形になるようファイル名を書き換える"""
    material_id = await _material_id(client)
    with sqlite3.connect(index_path) as conn:
        conn.execute("UPDATE materials SET file_name = 'nn.pdf' WHERE id = ?", (material_id,))
    conn.close()
    response = await client.get(f"/v1/materials/{material_id}")
    return response.json()


class TestListMaterialAnnotations:
    """GET /v1/materials/{material_id}/annotations"""

    async def test_付箋がない教材では空の一覧を返す(self, client: AsyncClient) -> None:
        assert await _list_notes(client, await _material_id(client)) == []

    async def test_作成日時の新しい順に返す(self, client: AsyncClient) -> None:
        material_id = await _material_id(client)
        first = await _create_note(client, material_id, "先に書いた付箋")
        second = await _create_note(client, material_id, "後に書いた付箋")

        assert await _list_notes(client, material_id) == [second, first]

    async def test_別の教材の付箋は含めない(self, client: AsyncClient) -> None:
        await _create_note(client, await _material_id(client, "nn"))

        assert await _list_notes(client, await _material_id(client, "cv")) == []

    async def test_存在しない教材は404を返す(self, client: AsyncClient) -> None:
        response = await client.get(f"/v1/materials/{uuid4()}/annotations")
        assert response.status_code == 404

    async def test_非公開の教材は404を返す(self, client: AsyncClient) -> None:
        draft_id = await _material_id(client, "nn", index=1)
        response = await client.get(f"/v1/materials/{draft_id}/annotations")
        assert response.status_code == 404

    async def test_サーバーを起動し直しても付箋が残る(
        self,
        client: AsyncClient,
        agent_settings: AgentSettings,
        fake_engine: FakeChatEngine,
        index_conn: sqlite3.Connection,
    ) -> None:
        material_id = await _material_id(client)
        note = await _create_note(client, material_id)

        restarted = create_app(agent_settings, chat_engine=fake_engine, index_conn=index_conn)
        async with AsyncClient(
            transport=ASGITransport(app=restarted), base_url="http://testserver"
        ) as restarted_client:
            assert await _list_notes(restarted_client, material_id) == [note]


class TestCreateMaterialNote:
    """POST /v1/materials/{material_id}/notes"""

    async def test_本文を書いたとおりに保存する(self, client: AsyncClient) -> None:
        material_id = await _material_id(client)
        note_id = str(uuid4())
        body = "  # 見出し\n<b>太字</b>\n"

        response = await client.post(
            f"/v1/materials/{material_id}/notes", json={"id": note_id, "body": body}
        )

        assert response.status_code == 201
        created = response.json()
        assert created["id"] == note_id
        assert created["kind"] == "note"
        assert created["body"] == body
        assert created["page"] is None
        assert await _list_notes(client, material_id) == [created]

    async def test_同じIDの再送は上書きせずに既存の付箋を200で返す(
        self, client: AsyncClient
    ) -> None:
        material_id = await _material_id(client)
        note = await _create_note(client, material_id, "最初の本文")

        response = await client.post(
            f"/v1/materials/{material_id}/notes", json={"id": note["id"], "body": "再送の本文"}
        )

        assert response.status_code == 200
        assert response.json() == note
        assert await _list_notes(client, material_id) == [note]

    async def test_別の教材の付箋と同じIDは409を返す(self, client: AsyncClient) -> None:
        note = await _create_note(client, await _material_id(client, "nn"))

        response = await client.post(
            f"/v1/materials/{await _material_id(client, 'cv')}/notes",
            json={"id": note["id"], "body": "付箋"},
        )

        assert response.status_code == 409
        assert response.json()["error_code"] == "annotation_id_conflict"

    async def test_存在しない教材は404を返す(self, client: AsyncClient) -> None:
        response = await client.post(
            f"/v1/materials/{uuid4()}/notes", json={"id": str(uuid4()), "body": "付箋"}
        )
        assert response.status_code == 404

    async def test_空白だけの本文は422を返す(self, client: AsyncClient) -> None:
        response = await client.post(
            f"/v1/materials/{await _material_id(client)}/notes",
            json={"id": str(uuid4()), "body": " \u3000\n"},
        )
        assert response.status_code == 422

    async def test_PDFの教材では記入時のページを保存する(
        self, client: AsyncClient, pdf_material: dict
    ) -> None:
        page = {"document_id": pdf_material["document"]["id"], "page_number": 3}

        response = await client.post(
            f"/v1/materials/{pdf_material['id']}/notes",
            json={"id": str(uuid4()), "body": "付箋", "page": page},
        )

        assert response.status_code == 201
        assert response.json()["page"] == page
        assert await _list_notes(client, pdf_material["id"]) == [response.json()]

    async def test_別の教材のドキュメントのページは422を返す(
        self, client: AsyncClient, pdf_material: dict
    ) -> None:
        response = await client.post(
            f"/v1/materials/{pdf_material['id']}/notes",
            json={
                "id": str(uuid4()),
                "body": "付箋",
                "page": {"document_id": str(uuid4()), "page_number": 3},
            },
        )
        assert response.status_code == 422

    async def test_PDFでない教材のページは422を返す(self, client: AsyncClient) -> None:
        material_id = await _material_id(client)
        material = (await client.get(f"/v1/materials/{material_id}")).json()

        response = await client.post(
            f"/v1/materials/{material_id}/notes",
            json={
                "id": str(uuid4()),
                "body": "付箋",
                "page": {"document_id": material["document"]["id"], "page_number": 1},
            },
        )
        assert response.status_code == 422


class TestUpdateNote:
    """PATCH /v1/notes/{note_id}"""

    async def test_本文だけを書き換え作成日時は変えない(self, client: AsyncClient) -> None:
        material_id = await _material_id(client)
        note = await _create_note(client, material_id, "書き換える前")

        response = await client.patch(f"/v1/notes/{note['id']}", json={"body": "書き換えた後"})

        assert response.status_code == 204
        assert await _list_notes(client, material_id) == [{**note, "body": "書き換えた後"}]

    async def test_存在しない付箋は404を返す(self, client: AsyncClient) -> None:
        response = await client.patch(f"/v1/notes/{uuid4()}", json={"body": "付箋"})
        assert response.status_code == 404


class TestDeleteNote:
    """DELETE /v1/notes/{note_id}"""

    async def test_削除した付箋だけが一覧から消える(self, client: AsyncClient) -> None:
        material_id = await _material_id(client)
        kept = await _create_note(client, material_id, "残す付箋")
        deleted = await _create_note(client, material_id, "消す付箋")

        response = await client.delete(f"/v1/notes/{deleted['id']}")

        assert response.status_code == 204
        assert await _list_notes(client, material_id) == [kept]

    async def test_削除済みの付箋は404を返す(self, client: AsyncClient) -> None:
        note = await _create_note(client, await _material_id(client))
        await client.delete(f"/v1/notes/{note['id']}")

        response = await client.delete(f"/v1/notes/{note['id']}")
        assert response.status_code == 404
