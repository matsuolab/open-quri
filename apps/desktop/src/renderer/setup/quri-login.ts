// Quri へのログイン（準備画面）とログアウト（設定画面）
function renderQuriLogin(loginUnreadable: boolean): void {
  if (!loginUnreadable) return;
  element("quri-status").textContent =
    "保存したログイン情報を読めませんでした（macでキーチェーンの使用が許可されなかったなど）。もう一度ログインしてください。";
}

// 待つ間もボタンを押せるままにし、押し直したらやり直す。画面を戻すのは最後に始めたログインが終わったときだけ
let quriLoginRun = 0;
async function quriLogin(): Promise<void> {
  const current = ++quriLoginRun;
  clearError();
  try {
    await bridge.quriLogin();
  } catch (error) {
    if (current === quriLoginRun) showError(error);
  } finally {
    if (current === quriLoginRun) {
      element("quri-code").hidden = true;
      element("quri-url-row").hidden = true;
      await refresh();
    }
  }
}

bridge.onQuriCode((code, url) => {
  element("quri-code").hidden = false;
  element("quri-url-row").hidden = false;
  element("quri-code").textContent = `ブラウザに表示されたコードが ${code} であることを確かめて、承認してください。`;
  element("quri-url").textContent = url;
});

element("quri-login").addEventListener("click", () => void quriLogin());
copyButton("quri-copy", () => bridge.copyQuriLoginUrl());
// メインプロセスが準備画面に替えるので、状態は読み直さない
element("quri-logout").addEventListener("click", () => void bridge.quriLogout().catch(showError));
