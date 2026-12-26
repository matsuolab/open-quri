// AI への接続。準備画面では選んだ方法だけを開き、設定画面では、つないだまま替えられるよう両方を開く
const REJECTED_TEXTS: Record<AiConnectionKind, string> = {
  chatgpt:
    "ChatGPTとの接続が無効になりました（期限が切れた、ChatGPTの設定で接続を外したなど）。もう一度サインインしてください。",
  api_key:
    "OpenAIのAPIキーが無効になりました（キーを削除したなど）。使えるキーで、もう一度接続してください。",
};

// 接続しただけでは済まず、学ぶ人に知らせることがあるときの文
function aiNotice({ connection, storage, leftover, rejected }: SetupStatus["ai"]): string {
  const notices: string[] = [];
  if (!connection && rejected) notices.push(REJECTED_TEXTS[rejected]);
  else if (!connection && storage === "unreadable") {
    notices.push(
      "保存した接続の情報を読めませんでした（macでキーチェーンの使用が許可されなかったなど）。もう一度接続してください。",
    );
  }
  // 次の起動で起きることが変わるので、保存できなかったことより優先する
  if (leftover) {
    notices.push("前の接続の情報をファイルから消せなかったため、次に起動したときに、前の接続に戻ることがあります。");
  } else if (storage === "unsaved") {
    notices.push("接続の情報を暗号化して保存できなかったため、次に起動したときに、もう一度接続が必要です。");
  }
  // 準備画面では、接続していないことは見出しでわかる
  if (isSettings && !connection && notices.length === 0) {
    notices.push("AIに接続していません。質問に答えるには、どちらかの方法で接続してください。");
  }
  return notices.join("");
}

function renderMethod(kind: AiConnectionKind, connection: AiConnectionKind | null): void {
  const method = element(`method-${kind}`);
  const current = kind === connection;
  method.classList.toggle("current", current);
  const badge = method.querySelector<HTMLElement>(".badge");
  if (badge) badge.hidden = !current;
  if (current) method.append(element("ai-model"), element("ai-disconnect"));
}

function renderAi(ai: SetupStatus["ai"]): void {
  const { connection, model, leftover } = ai;
  const notice = aiNotice(ai);
  element("ai-status").textContent = notice;
  element("ai-status").hidden = notice === "";
  element("ai-delete-leftover").hidden = !leftover;
  element("ai-model").textContent = `回答するモデル: ${model}`;
  element("ai-model").hidden = connection === null;
  element("ai-disconnect").hidden = connection === null;
  renderMethod("chatgpt", connection);
  renderMethod("api_key", connection);
  element("api-key-connect").textContent = connectLabel(connection);
}

function connectLabel(connection: AiConnectionKind | null): string {
  return connection ? "このキーに切り替える" : "このキーで接続";
}

// Quri と同じく、待つ間もボタンを押せるままにし、押し直したらやり直す（前のサインインはバックエンドが止める）
let chatgptLoginRun = 0;
async function chatgptLogin(): Promise<void> {
  const current = ++chatgptLoginRun;
  clearError();
  element("chatgpt-url-row").hidden = true;
  try {
    await bridge.chatgptLogin();
    clearApiKeyForm();
  } catch (error) {
    if (current === chatgptLoginRun) showError(error);
  } finally {
    if (current === chatgptLoginRun) {
      element("chatgpt-retry").hidden = true;
      element("chatgpt-url-row").hidden = true;
      await refresh();
    }
  }
}

bridge.onChatgptUrl((url) => {
  element("chatgpt-retry").hidden = false;
  element("chatgpt-url-row").hidden = false;
  element("chatgpt-url").textContent = url;
});

// 接続を替えたあとの画面に、入れたキーと断られた理由を残さない
function clearApiKeyForm(): void {
  element<HTMLInputElement>("api-key").value = "";
  element("api-key-error").textContent = "";
}

async function connectApiKey(): Promise<void> {
  const button = element<HTMLButtonElement>("api-key-connect");
  const label = button.textContent;
  element("api-key-error").textContent = "";
  button.disabled = true;
  button.textContent = "確認しています…";
  try {
    await bridge.connectApiKey(element<HTMLInputElement>("api-key").value);
    clearApiKeyForm();
    // 接続できると、バックエンドは待っているサインインを止める。止まった知らせを失敗として残さない
    clearError();
    await refresh();
  } catch (error) {
    button.textContent = label;
    // 画面の下端の #error は、入力欄を見ていると見えないことがあるので、入力欄のそばに出す
    showError(error, "api-key-error");
  } finally {
    button.disabled = false;
  }
}

async function disconnectAi(): Promise<void> {
  clearError();
  try {
    await bridge.disconnectAi();
    // 解除すると、バックエンドは確かめている API キーと待っているサインインも止める。止まった知らせを失敗として残さない
    clearError();
    element("api-key-error").textContent = "";
    await refresh();
  } catch (error) {
    showError(error);
  }
}

element("chatgpt-login").addEventListener("click", () => void chatgptLogin());
copyButton("chatgpt-copy", () => bridge.copyChatgptLoginUrl());
element("api-key-form").addEventListener("submit", (event) => {
  event.preventDefault();
  void connectApiKey();
});
element("ai-disconnect").addEventListener("click", () => void disconnectAi());
onClick("ai-delete-leftover", () => bridge.deleteAiLeftover());
