// アプリの自動更新。裏で新しい版をダウンロードし、再起動するか、次に終了したときに入れ替える
import { app, type BrowserWindow, dialog } from "electron";
import { autoUpdater } from "electron-updater";
import fs from "node:fs";
import path from "node:path";

// アプリを開いたままの人にも届くように、起動したときのほかにも確認する
const CHECK_INTERVAL_MS = 4 * 60 * 60 * 1000;
const RESTART = 0;
const LATER = 1;

// 配信先はビルドする側が決める（electron-builder の publish）。決めずに作ったアプリには、このファイルがない
function hasUpdateSource(): boolean {
  return app.isPackaged && fs.existsSync(path.join(process.resourcesPath, "app-update.yml"));
}

async function checkForUpdates(): Promise<void> {
  try {
    const result = await autoUpdater.checkForUpdates();
    await result?.downloadPromise;
  } catch {
    // オフラインなどでも、いまの版はそのまま使える。理由は electron-updater がログに出すので、次の確認を待つ
  }
}

export function startUpdater(currentWindow: () => BrowserWindow | null): void {
  if (!hasUpdateSource()) return;
  void checkForUpdates();
  const checks = setInterval(() => void checkForUpdates(), CHECK_INTERVAL_MS);
  autoUpdater.on("update-downloaded", ({ version }) => {
    // さらに新しい版のダウンロードを始めると、入れ替えを待つ版が消え、途中で終了したときに更新できない。その版は次の起動で受け取る
    clearInterval(checks);
    const window = currentWindow();
    if (!window || window.isDestroyed()) return;
    void dialog
      .showMessageBox(window, {
        type: "info",
        message: `新しい版（${version}）の準備ができました`,
        detail:
          "再起動すると新しくなります。AI の回答の途中なら、終わってから再起動してください。「あとで」を選ぶと、次にアプリを終了したときに更新します。",
        buttons: ["再起動して更新", "あとで"],
        // 入力の途中で出ても、Enter で再起動してしまわないようにする
        defaultId: LATER,
        cancelId: LATER,
      })
      .then(({ response }) => {
        // Windows では、インストーラーの画面を出さずに入れ替え、終わったら開き直す
        if (response === RESTART) autoUpdater.quitAndInstall(true, true);
      });
  });
}
