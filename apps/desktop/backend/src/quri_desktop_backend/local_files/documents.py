"""手元のファイルから、AI に渡すテキストを区切り（PDF のページ、スライド、テキストの行）ごとに取り出す

PDF と PowerPoint は拡張子で見分け、それ以外は中身がテキストとして読めるかで見分ける（拡張子を列挙しきれないため）。
図や画像の中の文字は取り出さない（テキストとして書かれたものだけ）。
"""

import codecs
from collections.abc import Callable, Iterator
from dataclasses import dataclass
from pathlib import Path

from pptx import Presentation
from pptx.shapes.base import BaseShape
from pptx.shapes.group import GroupShape
from pypdf import PdfReader

# テキストかどうかを見分けるために読む、ファイルの先頭の大きさ
_SNIFF_BYTES = 8192
# BOM のないテキストを試す文字コードの順。EUC-JP は Shift_JIS（cp932）の 1 バイト目（0x81〜0x9F）を
# 受け付けないので先に試す。逆の順では、EUC-JP のテキストが cp932 の半角カナとして読めてしまう
_ENCODINGS = ("utf-8", "euc_jp", "cp932")
_BOMS = (
    (codecs.BOM_UTF8, "utf-8-sig"),
    (codecs.BOM_UTF16_LE, "utf-16"),
    (codecs.BOM_UTF16_BE, "utf-16"),
)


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


def _decode(data: bytes, *, final: bool) -> str | None:
    """テキストとして読めれば文字列を、読めなければ（バイナリ・わからない文字コード）None を返す

    final=False はファイルの先頭だけのときで、末尾で切れた文字は読めるものとみなす。
    """
    bom_encoding = next((encoding for bom, encoding in _BOMS if data.startswith(bom)), None)
    if bom_encoding is None and b"\x00" in data:
        return None
    for encoding in (bom_encoding,) if bom_encoding else _ENCODINGS:
        try:
            return codecs.getincrementaldecoder(encoding)().decode(data, final=final)
        except UnicodeDecodeError:
            continue
    return None


def _text_lines(path: Path) -> list[str]:
    text = _decode(path.read_bytes(), final=True)
    if text is None:
        raise ValueError(f"テキストとして読めません: {path}")
    return text.splitlines()


def _is_text(path: Path) -> bool:
    with path.open("rb") as file:
        return _decode(file.read(_SNIFF_BYTES), final=False) is not None


@dataclass(frozen=True)
class Format:
    """ファイルの種類ごとの、区切りの呼び名、取り出し方と、AI に渡すときの書き方"""

    noun: str
    sections: Callable[[Path], list[str]]
    render: Callable[[int, str], str]
    separator: str


def _render_page(noun: str) -> Callable[[int, str], str]:
    return lambda number, text: f"--- {noun} {number} ---\n{text.strip()}"


PDF = Format("ページ", _pdf_pages, _render_page("ページ"), "\n\n")
PPTX = Format("スライド", _pptx_pages, _render_page("スライド"), "\n\n")
# 行の番号はソースコードの何行目かを示せるように付ける。字下げを残すため行の中身は変えない
TEXT = Format("行", _text_lines, lambda number, line: f"{number}\t{line}", "\n")

_BY_SUFFIX = {".pdf": PDF, ".pptx": PPTX}


def format_of(path: Path) -> Format | None:
    """読める種類のファイルなら、その取り出し方。読めない種類（バイナリなど）は None"""
    if known := _BY_SUFFIX.get(path.suffix.lower()):
        return known
    return TEXT if _is_text(path) else None
