"""CatalogQueryService のテスト"""

import asyncio
import sqlite3
from uuid import UUID

from src.infrastructure.catalog_query_service import CatalogQueryService


class TestGetMaterial:
    async def test_同時に読み取っても頼んだ教材を返す(self, index_conn: sqlite3.Connection) -> None:
        service = CatalogQueryService(index_conn, public_base_url="http://localhost:8001")
        rows = index_conn.execute("SELECT id FROM materials").fetchall()
        # 接続の使い方の誤りは、重なり方によって出ないことがあるため、多めに重ねる
        requested = [UUID(row["id"]) for row in rows] * 100

        materials = await asyncio.gather(*map(service.get_material, requested))

        assert [material and material.id for material in materials] == requested
