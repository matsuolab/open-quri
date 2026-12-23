"""チャットの AI が、学ぶ人の選んだ手元のフォルダのファイルを探して読むツールと、その使い方の指示"""

import asyncio
import json
import logging
from collections.abc import Awaitable, Callable

from quri_desktop_backend.local_files.documents import FORMATS
from quri_desktop_backend.local_files.folders import LocalFolders

logger = logging.getLogger(__name__)

LOCAL_FILES_INSTRUCTIONS = """\
# 学ぶ人の手元のファイルを読むとき

学ぶ人は、この PC のフォルダを選んで、そこにある PDF と PowerPoint を読ませられる。学ぶ人が手元の資料・スライド・ファイルに触れたら、list_local_files で探し、read_local_file で読んでから答える。
- 答えには、どのファイルの何ページ（何枚目のスライド）に基づくかを書く。
- 長いファイルは一度に読み切れないので、結果の最後にある start_page で続きを読む。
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
        # 読むときと同じ確かめ方で、フォルダの外を指すシンボリックリンクは名前も大きさも出さない
        files = sorted(
            {
                resolved
                for root in roots
                for path in root.rglob("*")
                if path.suffix.lower() in FORMATS
                and not any(part.startswith(".") for part in path.relative_to(root).parts)
                and (resolved := self._folders.resolve(str(path))) is not None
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

    async def read_local_file(
        self, path: str, start_page: int = 1, end_page: int | None = None
    ) -> str:
        """手元のファイルのテキストを、ページ（スライド）の番号を付けて返す。

        Args:
            path: list_local_files の path
            start_page: 読み始めるページ（1 から）
            end_page: 読み終えるページ（省くと最後まで。量が多いと途中で止め、続きの start_page を伝える）
        """
        resolved = self._folders.resolve(path)
        if resolved is None:
            return f"読めません: 学ぶ人が選んだフォルダの中に見つかりません。list_local_files で path を確かめてください: {path}"
        format_ = FORMATS.get(resolved.suffix.lower())
        if format_ is None:
            return f"読めません: この種類のファイルは読めません（読めるのは {'・'.join(FORMATS)}）: {path}"
        try:
            pages = await asyncio.to_thread(format_.pages, resolved)
        except Exception:
            logger.exception("手元のファイルを読めませんでした: %s", resolved)
            return f"読めません: ファイルが壊れているか、暗号化されています: {path}"
        noun = format_.page_noun
        first = max(start_page, 1)
        last = len(pages) if end_page is None else min(end_page, len(pages))
        if first > last:
            return (
                f"読めません: 「{resolved.name}」は全 {len(pages)} {noun}です。"
                f"start_page と end_page は 1〜{len(pages)} の間で指定してください。"
            )
        blocks: list[str] = []
        used = 0
        shown = first - 1
        for number in range(first, last + 1):
            block = f"--- {noun} {number} ---\n{pages[number - 1].strip()}"
            if blocks and used + len(block) > _MAX_CHARS:
                break
            if len(block) > _MAX_CHARS:
                # 1 ページだけで上限を超えるときは、そのページを切って次のページから続けさせる
                block = f"{block[:_MAX_CHARS]}\n（{noun} {number} は長いため、途中で切りました。）"
            blocks.append(block)
            used += len(block)
            shown = number
        header = f"「{resolved.name}」 全 {len(pages)} {noun}（{noun} {first}〜{shown}）"
        parts = [header, *blocks]
        if shown < last:
            parts.append(f"続きは start_page={shown + 1} で読んでください。")
        return "\n\n".join(parts)


def local_file_tools(*, folders: LocalFolders) -> list[Callable[..., Awaitable[str] | str]]:
    tools = LocalFileTools(folders)
    return [tools.list_local_files, tools.read_local_file]
