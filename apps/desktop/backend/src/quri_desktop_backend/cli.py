"""コマンド

quri-desktop-backend serve    デスクトップアプリのメインプロセスと標準入出力でやり取りする（メインプロセスが起動する）
"""

import argparse
import asyncio

from quri_desktop_backend.server import serve


def main() -> None:
    parser = argparse.ArgumentParser(prog="quri-desktop-backend")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("serve")
    parser.parse_args()
    asyncio.run(serve())


if __name__ == "__main__":
    main()
