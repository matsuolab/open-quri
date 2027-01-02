import type { Session, WebContents } from "electron";

// HTML の教材の枠（about:srcdoc）を外へ移らせない。CSP は移動を止めないので、移れると教材が学習者の入力を URL に載せて外へ送れる
export function keepSubframesInPlace(contents: WebContents): void {
  contents.on("will-frame-navigate", (details) => {
    if (details.isMainFrame) return;
    if (details.url !== "about:srcdoc" && details.url !== "about:blank") details.preventDefault();
  });
}

// 枠からの通信を、名前解決の前に止める。Alt を押しながらのリンクのクリックは移動ではなくダウンロードになり、CSP・sandbox・will-frame-navigate のどれも止めない。アプリの中の枠は教材の枠だけなので、枠からの通信はすべて断る
export function refuseSubframeRequests(session: Session): void {
  session.webRequest.onBeforeRequest({ urls: ["http://*/*", "https://*/*"] }, (details, callback) => {
    // メインプロセスの通信には webContents がない。通信の途中で消えた枠は見分けられないので、枠と同じく断る
    const fromPage = details.webContentsId !== undefined;
    callback({ cancel: fromPage && details.frame?.parent !== null });
  });
}
