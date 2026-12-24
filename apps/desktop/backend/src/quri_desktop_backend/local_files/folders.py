"""学ぶ人が AI に読ませてよいと選んだ、手元のフォルダ

バックエンドがこの一覧を持ち、AI のツールはこの中のファイルだけを読む。選ぶのは準備画面（メインプロセスが OS のダイアログを開く）。
"""

import json
import stat
from pathlib import Path

from quri_desktop_backend.credentials import write_private


class LocalFolders:
    def __init__(self, path: Path) -> None:
        self._path = path

    def roots(self) -> list[Path]:
        if not self._path.exists():
            return []
        return [Path(p) for p in json.loads(self._path.read_text(encoding="utf-8"))]

    def add(self, folder: Path) -> None:
        resolved = folder.resolve()
        if not resolved.is_dir():
            raise ValueError(f"フォルダではありません: {folder}")
        current = self.roots()
        if resolved not in current:
            self._save([*current, resolved])

    def remove(self, folder: Path) -> None:
        self._save([p for p in self.roots() if p != folder.resolve()])

    def resolve(self, path: str) -> Path | None:
        """選んだフォルダの中にあるファイルの実体の場所

        シンボリックリンクや .. で外を指すものと、隠しファイル・隠しフォルダの中（.env や .git など、
        学ぶ人が読ませるつもりのない設定や秘密が置かれやすい）と、サインインの情報があるアプリ自身の
        データの場所を指すものは None。
        """
        try:
            resolved = Path(path).resolve(strict=True)
        except (OSError, RuntimeError):
            return None
        if not resolved.is_file() or resolved.is_relative_to(self._path.parent.resolve()):
            return None
        return resolved if any(_visible_inside(resolved, root) for root in self.roots()) else None

    def _save(self, folders: list[Path]) -> None:
        write_private(self._path, json.dumps([str(p) for p in folders], ensure_ascii=False))


def _visible_inside(path: Path, root: Path) -> bool:
    if not path.is_relative_to(root):
        return False
    depth = len(path.relative_to(root).parts)
    return not any(_hidden(p) for p in [path, *path.parents][:depth])


def _hidden(path: Path) -> bool:
    if path.name.startswith("."):
        return True
    # Windows の AppData や macOS の ~/Library は、名前ではなく OS の属性で隠れている
    status = path.stat()
    return bool(
        getattr(status, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_HIDDEN
        or getattr(status, "st_flags", 0) & stat.UF_HIDDEN
    )
