// 1 つのページを、準備画面（初回。Quri へのログインと AI への接続を 1 つずつ）と、設定画面（学習の画面に重ねる）の 2 通りに見せる。どちらで開くかは main/settings-view.ts が hash で渡す
const SECTIONS = ["quri", "ai", "folders", "display", "account"] as const;
type Section = (typeof SECTIONS)[number];

const isSettings = location.hash === "#settings";
let settingsSection: Section = "ai";

function endLoading(): void {
  document.documentElement.classList.remove("loading");
  element("loading").hidden = true;
}

function showSection(shown: Section): void {
  endLoading();
  for (const section of SECTIONS) element(section).hidden = section !== shown;
}

function renderSettings(): void {
  showSection(settingsSection);
  for (const button of element("nav").querySelectorAll("button")) {
    if (button.dataset.section === settingsSection) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
}

function renderStep(id: string, state: "done" | "current" | "next"): void {
  const step = element(id);
  step.className = state;
  if (state === "current") step.setAttribute("aria-current", "step");
  else step.removeAttribute("aria-current");
}

async function renderSetup({ quriSignedIn, ai }: SetupStatus): Promise<void> {
  // 知らせることがなければ、押すだけの画面を挟まずに学習の画面へ進む
  if (quriSignedIn && ai.connection && aiNotice(ai) === "") {
    await bridge.openApp();
    return;
  }
  showSection(quriSignedIn ? "ai" : "quri");
  renderStep("step-quri", quriSignedIn ? "done" : "current");
  renderStep("step-ai", quriSignedIn ? "current" : "next");
  element("open-app").hidden = !(quriSignedIn && ai.connection);
}

async function refresh(): Promise<void> {
  element("retry").hidden = true;
  try {
    const status = await bridge.status();
    renderQuriLogin(status.quriLoginUnreadable);
    renderAi(status.ai);
    renderFolders(status.folders);
    if (isSettings) renderSettings();
    else await renderSetup(status);
  } catch (error) {
    // 状態がわからないとどのボタンも出せないので、確かめ直すボタンを出す
    showError(error);
    endLoading();
    element("retry").hidden = false;
  }
}

function startSetup(): void {
  element("ai-heading").textContent = "AIの使い方を選ぶ";
  // 送る前に読めるよう、接続する前は開いておく
  element<HTMLDetailsElement>("ai-data").open = true;
  onClick("open-app", () => bridge.openApp());
}

function startSettings(): void {
  const close = () => {
    clearError();
    clearApiKeyForm();
    void bridge.closeSettings();
  };
  bridge.onSettingsOpened(() => {
    settingsSection = "ai";
    element("panel").focus();
    void refresh();
  });
  element("close-settings").addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
  // 後ろに透けている学習の画面を押したら閉じる
  document.addEventListener("mousedown", (event) => {
    if (!(event.target as Element).closest(".panel")) close();
  });
  for (const button of element("nav").querySelectorAll("button")) {
    button.addEventListener("click", () => {
      settingsSection = button.dataset.section as Section;
      clearError();
      renderSettings();
      if (settingsSection === "display") void updateDisplay(() => bridge.displaySettings());
    });
  }
}

document.documentElement.classList.add("loading", isSettings ? "settings" : "setup");
if (isSettings) startSettings();
else startSetup();

element("retry").addEventListener("click", () => {
  clearError();
  void refresh();
});
element("panel").focus();

void refresh();
