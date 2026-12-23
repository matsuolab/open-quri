"""手元のファイル（PDF・PowerPoint）から、ページ（スライド）ごとのテキストを取り出す

図や画像の中の文字は取り出さない（テキストとして書かれたものだけ）。
"""

from collections.abc import Callable, Iterator
from dataclasses import dataclass
from pathlib import Path

from pptx import Presentation
from pptx.shapes.base import BaseShape
from pptx.shapes.group import GroupShape
from pypdf import PdfReader


def _pdf_pages(path: Path) -> list[str]:
    return [page.extract_text() or "" for page in PdfReader(path).pages]


def _shape_texts(shapes: Iterator[BaseShape]) -> Iterator[str]:
    for shape in shapes:
        if isinstance(shape, GroupShape):
            yield from _shape_texts(iter(shape.shapes))
        elif shape.has_text_frame:
            yield shape.text_frame.text
        elif getattr(shape, "has_table", False):
            for row in shape.table.rows:
                yield " | ".join(cell.text for cell in row.cells)


def _pptx_pages(path: Path) -> list[str]:
    pages = []
    for slide in Presentation(str(path)).slides:
        texts = list(_shape_texts(iter(slide.shapes)))
        if slide.has_notes_slide and (notes := slide.notes_slide.notes_text_frame.text).strip():
            texts.append(f"[ノート] {notes}")
        pages.append("\n".join(t for t in texts if t.strip()))
    return pages


@dataclass(frozen=True)
class Format:
    """ファイルの種類ごとの、ページの呼び名と取り出し方"""

    page_noun: str
    pages: Callable[[Path], list[str]]


FORMATS: dict[str, Format] = {
    ".pdf": Format("ページ", _pdf_pages),
    ".pptx": Format("スライド", _pptx_pages),
}
