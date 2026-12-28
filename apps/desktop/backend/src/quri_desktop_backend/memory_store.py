"""学習メモリの配置規則と、ローカルファイルへの保存を扱う。"""

import glob
import os
import re
import shutil
import tempfile
import warnings
from dataclasses import dataclass
from pathlib import Path
from uuid import uuid4

from pydantic import TypeAdapter

from quri_desktop_backend.confined_path import resolve_within
from quri_desktop_backend.memory_models import ProcessedThread

OVERVIEW_FILE = "memory.md"
PROCESSING_FILE = ".processing.json"
DETAILS_DIRECTORY = "details"
# 入れ替えのあいだ保存先の隣に置くフォルダの名前。戻せる原本と、入れ替えが済んで消すだけのもの
_BACKUP = "previous"
_REPLACED = "replaced"
_DETAIL_PATH = re.compile(rf"{DETAILS_DIRECTORY}/[a-z0-9]+(?:-[a-z0-9]+)*\.md")
_PROCESSING = TypeAdapter(dict[str, ProcessedThread])


def detail_path(slug: str) -> str:
    return f"{DETAILS_DIRECTORY}/{slug}.md"


def is_detail_path(name: str) -> bool:
    return _DETAIL_PATH.fullmatch(name) is not None


@dataclass(frozen=True)
class MemorySnapshot:
    overview: str
    details: dict[str, str]
    processing: dict[str, ProcessedThread] | None = None

    @classmethod
    def from_markdown(
        cls, files: dict[str, str], *, processing: dict[str, ProcessedThread] | None = None
    ) -> "MemorySnapshot":
        if OVERVIEW_FILE not in files:
            raise ValueError("概要のmemory.mdがありません。")
        return cls(
            files[OVERVIEW_FILE], {p: t for p, t in files.items() if p != OVERVIEW_FILE}, processing
        )

    @property
    def markdown(self) -> dict[str, str]:
        return {OVERVIEW_FILE: self.overview, **self.details}

    @property
    def files(self) -> dict[str, str]:
        files = self.markdown
        if self.processing is not None:
            files[PROCESSING_FILE] = (
                _PROCESSING.dump_json(self.processing, indent=2).decode() + "\n"
            )
        return files


class MemoryRepository:
    def __init__(self, destination: Path, *, base: Path) -> None:
        self._destination = destination
        self._base = base

    @property
    def destination(self) -> Path:
        return resolve_within(self._destination, self._base)

    def _beside(self, label: str) -> Path:
        """保存先の隣に置く、入れ替え用のフォルダの新しいパス。"""
        destination = self.destination
        return destination.with_name(f".{destination.name}.{label}-{uuid4().hex}")

    def _left(self, label: str) -> list[Path]:
        destination = self.destination
        return sorted(destination.parent.glob(f"{glob.escape(f'.{destination.name}.{label}-')}*"))

    def is_interrupted(self) -> bool:
        """入れ替えの途中で止まり、メモリが退避先にだけ残っているか。"""
        return not self.destination.exists() and bool(self._left(_BACKUP))

    def ensure_absent(self) -> None:
        """初回生成で、既存のメモリや、入れ替えの途中で止まって退避先に残ったメモリを置き換えない。"""
        if self.destination.exists():
            raise FileExistsError(
                "保存先が存在します。初回生成は新しいディレクトリを指定してください。"
            )
        if self.is_interrupted():
            raise FileExistsError(
                "前回の更新が途中で止まり、メモリが退避先に残っています。先にupdate-memoryで戻してください。"
            )

    def recover(self) -> None:
        """前回の更新が入れ替えの途中で強制終了していたら原本を戻し、使い終えた退避を消す。

        実行中の更新の退避先を動かさないよう、更新のロックを取ってから呼ぶ。
        """
        for replaced in self._left(_REPLACED):
            shutil.rmtree(replaced, ignore_errors=True)
        destination = self.destination
        # 保存先があれば、退避が残っていても触らない。人が手で戻している途中なら、退避のほうが完全な原本になる
        if destination.exists():
            return
        backups = self._left(_BACKUP)
        if len(backups) > 1:
            raise FileExistsError(
                f"メモリの退避先が複数あるため、自動で戻せません: {', '.join(map(str, backups))}"
            )
        if backups:
            os.rename(backups[0], destination)

    def create(self, files: dict[str, str]) -> None:
        """同じファイルシステム内で書き終えてから公開し、既存メモリは上書きしない。"""
        self.ensure_absent()
        destination = self.destination
        destination.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(dir=destination.parent, prefix=".memory-") as temporary:
            staged = Path(temporary) / "memory"
            self._write(staged, files)
            os.rename(staged, destination)

    def get(self) -> MemorySnapshot:
        return self._read(self.destination)

    def _read(self, folder: Path) -> MemorySnapshot:
        if not folder.is_dir():
            raise FileNotFoundError("保存済みメモリがありません。先に初回生成してください。")
        files = {}
        for path in sorted(folder.rglob("*")):
            name = path.relative_to(folder).as_posix()
            if path.is_symlink():
                raise ValueError("メモリ内のシンボリックリンクは読み込めません。")
            if path.name == ".DS_Store" and path.is_file():
                continue
            if path.is_dir() and name == DETAILS_DIRECTORY:
                continue
            if not path.is_file() or (
                name not in {OVERVIEW_FILE, PROCESSING_FILE} and not is_detail_path(name)
            ):
                raise ValueError("メモリ以外のファイルがあるため更新できません。")
            files[name] = path.read_text(encoding="utf-8")
        text = files.pop(PROCESSING_FILE, None)
        processing = _PROCESSING.validate_json(text) if text is not None else None
        return MemorySnapshot.from_markdown(files, processing=processing)

    def _write(
        self, folder: Path, files: dict[str, str], *, reuse: dict[str, Path] | None = None
    ) -> None:
        if any(n not in {OVERVIEW_FILE, PROCESSING_FILE} and not is_detail_path(n) for n in files):
            raise ValueError("メモリの保存パスが不正です。")
        folder.mkdir(mode=0o700)
        for name, text in files.items():
            path = folder / name
            path.parent.mkdir(parents=True, exist_ok=True)
            if reuse is not None and name in reuse:
                os.link(reuse[name], path)
            else:
                path.write_text(text, encoding="utf-8")
                path.chmod(0o600)

    def replace(self, memory: MemorySnapshot, *, previous: MemorySnapshot) -> bool:
        """候補を書き終えてから差し替え、通常の反映失敗では原本へ戻す。"""
        destination = self.destination
        if self.get() != previous:
            raise ValueError("処理中にメモリが変更されたため更新を中止しました。")
        if memory == previous:
            return False
        files = memory.files
        with tempfile.TemporaryDirectory(
            dir=destination.parent, prefix=".memory-update-"
        ) as temporary:
            staged = Path(temporary) / "memory"
            old_files = previous.files
            self._write(
                staged,
                files,
                reuse={n: destination / n for n, text in files.items() if old_files.get(n) == text},
            )
            if self.get() != previous:
                raise ValueError("処理中にメモリが変更されたため更新を中止しました。")
            # 復元自体に失敗しても、原本を一時領域の自動削除に巻き込まない。
            backup = self._beside(_BACKUP)
            try:
                os.rename(destination, backup)
                if self._read(backup) != previous:
                    raise ValueError("反映直前にメモリが変更されたため更新を中止しました。")
                os.rename(staged, destination)
            except BaseException:
                if backup.exists() or backup.is_symlink():
                    os.rename(backup, destination)
                raise
            try:
                # 入れ替えが済んだ印。印のない退避は、まだ要る原本かもしれないので自動では消さない
                backup = backup.rename(self._beside(_REPLACED))
                shutil.rmtree(backup)
            except OSError:
                warnings.warn(
                    f"更新は完了しましたが、退避データを削除できませんでした: {backup}",
                    UserWarning,
                    stacklevel=2,
                )
        return True
