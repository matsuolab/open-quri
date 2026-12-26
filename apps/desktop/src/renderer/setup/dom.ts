// 準備画面と設定画面の部品が共有する道具。CSP と file: のためモジュールにせず、setup.html が順に読み込む（import を使わない）
const bridge = window.desktop;

function element<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`#${id} がありません`);
  return found as T;
}

function showError(error: unknown, id = "error"): void {
  element(id).textContent = (error as Error).message.replace(
    /^Error invoking remote method '[^']+': (Error: )?/,
    "",
  );
  // 低いウィンドウでは、画面の下端の理由が枠の外に隠れる
  element(id).scrollIntoView({ block: "nearest" });
}

function clearError(): void {
  element("error").textContent = "";
}

// 終わったら、成功でも失敗でも状態を読み直す
async function run(button: HTMLButtonElement, action: () => Promise<void>): Promise<void> {
  button.disabled = true;
  clearError();
  try {
    await action();
  } catch (error) {
    showError(error);
  } finally {
    button.disabled = false;
    await refresh();
  }
}

function onClick(id: string, action: () => Promise<void>): void {
  const button = element<HTMLButtonElement>(id);
  button.addEventListener("click", () => void run(button, action));
}

function copyButton(id: string, copy: () => Promise<void>): void {
  element(id).addEventListener("click", () => {
    void copy().then(() => {
      const button = element(id);
      button.classList.add("copied");
      setTimeout(() => button.classList.remove("copied"), 1200);
    });
  });
}
