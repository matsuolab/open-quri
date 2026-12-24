"""コマンド

quri-desktop-backend serve    デスクトップアプリのメインプロセスと標準入出力でやり取りする（メインプロセスが起動する）
quri-desktop-backend generate-memory    会話から学習メモリを初回生成する

アプリが保存した ChatGPT の資格情報は、メインプロセスだけが復号できる。generate-memory は実行のたびにサインインし、
資格情報をどこにも保存しない。
"""

import argparse
import asyncio
import dataclasses
import json
import sqlite3
import sys
import webbrowser
from pathlib import Path

from pydantic_ai.models.openai import OpenAIResponsesModel
from pydantic_ai.providers.openai_chatgpt import OpenAIChatGPTCredentials, OpenAIChatGPTProvider
from quri_chat_core.infrastructure.sqlite_thread_repository import SqliteThreadRepository

from quri_desktop_backend.engine import create_login_flow, model_name
from quri_desktop_backend.memory import generate_memory
from quri_desktop_backend.memory_source import read_export, read_repository
from quri_desktop_backend.memory_store import MemoryRepository
from quri_desktop_backend.server import serve, web_data_dir


async def _sign_in() -> OpenAIChatGPTCredentials:
    flow = create_login_flow(None)
    url = flow.authorization_url()
    # 標準出力は生成の結果だけにする
    print(
        "ブラウザで ChatGPT のサインイン画面を開きます。開かない場合は次の URL を開いてください。",
        url,
        sep="\n",
        file=sys.stderr,
    )
    webbrowser.open(url)
    return await flow.exchange_code_from_callback()


async def _generate_memory(args: argparse.Namespace) -> None:
    # 入出力のパスはホーム配下に限る。モデルを呼ぶ前に保存先を確かめ、生成を無駄にしない。
    home = Path.home()
    repository = MemoryRepository(args.output, base=home)
    output = repository.destination
    if output.exists():
        raise FileExistsError("保存先が存在します。新しいディレクトリを指定してください。")
    if args.from_export:
        conversations = read_export(args.from_export, base=home)
    else:
        from src.presentation.rest.dependencies import SINGLE_USER

        database = web_data_dir() / "db.sqlite"
        conn = sqlite3.connect(
            f"{database.resolve().as_uri()}?mode=ro", uri=True, check_same_thread=False
        )
        conn.row_factory = sqlite3.Row
        try:
            conn.execute("BEGIN")
            conversations = await read_repository(SqliteThreadRepository(conn), SINGLE_USER)
        finally:
            conn.close()
    model = OpenAIResponsesModel(model_name(), provider=OpenAIChatGPTProvider(await _sign_in()))
    result = await generate_memory(conversations, model=model)
    repository.create(result.files)
    print(
        json.dumps(
            {
                "output": str(output),
                "threads": len(conversations),
                "files": list(result.files),
                "usage": dataclasses.asdict(result.usage),
            },
            ensure_ascii=False,
        )
    )


def main() -> None:
    parser = argparse.ArgumentParser(prog="quri-desktop-backend")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("serve")
    memory = sub.add_parser("generate-memory", help="会話から学習メモリを初回生成する")
    memory.add_argument("--from-export", type=Path, help="取得済みの1ユーザーの会話JSON")
    memory.add_argument("--output", type=Path, default=Path.home() / ".quri")
    args = parser.parse_args()
    match args.command:
        case "serve":
            asyncio.run(serve())
        case "generate-memory":
            asyncio.run(_generate_memory(args))


if __name__ == "__main__":
    main()
