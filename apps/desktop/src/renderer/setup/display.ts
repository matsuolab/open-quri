// 言語と外観（設定画面）。値は学習の画面が持つので、変えたあとも、返ってきた値で描き直す
const localeSelect = element<HTMLSelectElement>("locale");
const themeFieldset = element<HTMLFieldSetElement>("theme");

function renderDisplay({ theme, locale, locales }: DisplaySettings): void {
  localeSelect.replaceChildren(
    ...locales.map(({ code, label }) => new Option(label, code, false, code === locale)),
  );
  const current = themeFieldset.querySelector<HTMLInputElement>(`input[value="${theme}"]`);
  if (current) current.checked = true;
}

async function updateDisplay(request: () => Promise<DisplaySettings>): Promise<void> {
  localeSelect.disabled = true;
  themeFieldset.disabled = true;
  clearError();
  try {
    renderDisplay(await request());
  } catch (error) {
    showError(error);
    // 変えられなかった値を、選んだままにしない
    await bridge.displaySettings().then(renderDisplay, () => undefined);
  } finally {
    localeSelect.disabled = false;
    themeFieldset.disabled = false;
  }
}

localeSelect.addEventListener("change", () => {
  const locale = localeSelect.value;
  void updateDisplay(() => bridge.changeDisplay({ kind: "locale", locale }));
});
themeFieldset.addEventListener("change", (event) => {
  const theme = (event.target as HTMLInputElement).value === "dark" ? "dark" : "light";
  void updateDisplay(() => bridge.changeDisplay({ kind: "theme", theme }));
});
