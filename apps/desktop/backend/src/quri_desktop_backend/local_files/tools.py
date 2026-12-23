"""チャットの AI が、学ぶ人の選んだ手元のフォルダのファイルを探して読むツールと、その使い方の指示"""

import asyncio
import json
import logging
from collections.abc import Awaitable, Callable
from pathlib import Path

from quri_desktop_backend.local_files.documents import format_of
from quri_desktop_backend.local_files.folders import LocalFolders

logger = logging.getLogger(__name__)

LOCAL_FILES_INSTRUCTIONS = """\
# 学ぶ人の手元のファイルを読むとき

学ぶ人は、この PC のフォルダを選んで、そこにある PDF・PowerPoint・テキストのファイル（メモ、ソースコード、設定ファイルなど）を読ませられる。学ぶ人が手元の資料・スライド・ファイルに触れたら、list_local_files で探し、read_local_file で読んでから答える。
- 答えには、どのファイルの何ページ（何枚目のスライド、何行目）に基づくかを書く。
- 長いファイルは一度に読み切れないので、結果の最後にある start で続きを読む。
- 図や画像の中の文字は読めない。読めなかった部分は推測で補わず、そう伝える。
"""

# 1 回で返す量の上限（文字）。超えるページは次の呼び出しで読ませる
_MAX_CHARS = 40_000
# 一覧に出す数の上限。超えたら、フォルダを絞ってもらう
_MAX_FILES = 500

_NO_FOLDERS = "読めるフォルダがありません。学ぶ人に、準備画面の「手元のフォルダ」で読ませたいフォルダを選んでもらってください。"


class LocalFileTools:
    def __init__(self, folders: LocalFolders) -> None:
        self._folders = folders

    def list_local_files(self) -> str:
        """学ぶ人が選んだフォルダにある、読めるファイルの一覧（path・大きさ）を JSON で返す。"""
        roots = self._folders.roots()
        if not roots:
            return _NO_FOLDERS
        # 読むときと同じ確かめ方で、フォルダの外を指すシンボリックリンクや隠しファイルは名前も大きさも出さない
        files = sorted(
            {
                resolved
                for root in roots
                for path in root.rglob("*")
                if (resolved := self._folders.resolve(str(path))) is not None
                and _readable(resolved)
            }
        )
        listed = [{"path": str(p), "kilobytes": p.stat().st_size // 1024} for p in files]
        if len(listed) > _MAX_FILES:
            return json.dumps(
                {
                    "files": listed[:_MAX_FILES],
                    "message": f"ほかに {len(listed) - _MAX_FILES} 個あります。",
                },
                ensure_ascii=False,
            )
        return json.dumps(listed, ensure_ascii=False)

    async def read_local_file(self, path: str, start: int = 1, end: int | None = None) -> str:
        """手元のファイルのテキストを、PDF はページ、PowerPoint はスライド、テキストは行の番号を付けて返す。

        Args:
            path: list_local_files の path
            start: 読み始める番号（PDF はページ、PowerPoint はスライド、テキストは行。1 から）
            end: 読み終える番号（省くと最後まで。量が多いと途中で止め、続きの start を伝える）
        """
        resolved = self._folders.resolve(path)
        if resolved is None:
            return f"読めません: 学ぶ人が選んだフォルダの中に見つかりません。list_local_files で path を確かめてください: {path}"
        try:
            format_ = await asyncio.to_thread(format_of, resolved)
            if format_ is None:
                return f"読めません: PDF・PowerPoint・テキストのファイルではありません: {path}"
            sections = await asyncio.to_thread(format_.sections, resolved)
        except Exception:
            logger.exception("手元のファイルを読めませんでした: %s", resolved)
            return f"読めません: ファイルが壊れているか、暗号化されているか、文字コードがわかりません: {path}"
        noun = format_.noun
        if not sections:
            return f"「{resolved.name}」 全 0 {noun}（中身がありません）"
        first = max(start, 1)
        last = len(sections) if end is None else min(end, len(sections))
        if first > last:
            return (
                f"読めません: 「{resolved.name}」は全 {len(sections)} {noun}です。"
                f"start と end は 1〜{len(sections)} の間で指定してください。"
            )
        blocks: list[str] = []
        used = 0
        shown = first - 1
        for number in range(first, last + 1):
            block = format_.render(number, sections[number - 1])
            if blocks and used + len(block) > _MAX_CHARS:
                break
            if len(block) > _MAX_CHARS:
                # 1 ページだけで上限を超えるときは、そのページを切って次のページから続けさせる
                block = f"{block[:_MAX_CHARS]}\n（{noun} {number} は長いため、途中で切りました。）"
            blocks.append(block)
            used += len(block)
            shown = number
        header = f"「{resolved.name}」 全 {len(sections)} {noun}（{noun} {first}〜{shown}）"
        parts = [header, format_.separator.join(blocks)]
        if shown < last:
            parts.append(f"続きは start={shown + 1} で読んでください。")
        return "\n\n".join(parts)


def _readable(path: Path) -> bool:
    try:
        return format_of(path) is not None
    except OSError:
        return False


def local_file_tools(*, folders: LocalFolders) -> list[Callable[..., Awaitable[str] | str]]:
    tools = LocalFileTools(folders)
    return [tools.list_local_files, tools.read_local_file]
