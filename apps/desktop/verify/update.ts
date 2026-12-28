// 配布用のアプリを 2 つの版で作り、古い版で作った会話と教材が、自動更新のあとも残ることを確かめる（使い方と範囲は README の「自動更新」）
import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { type ElectronApplication, _electron as electron } from "playwright-core";
import { type Fakes, startFakes } from "./fakes/server.ts";
import { desktopDir, hooksDir } from "./paths.ts";

const OLD = "0.0.1";
const NEW = "0.0.2";
// 手元に入れてある Quri Desktop と、インストールの登録やデータの場所が重ならないようにする
const PRODUCT = "Quri Update Check";
const UPDATE_TIMEOUT_MS = 180_000;
const QUESTION = "更新の前に送った質問";
const ANSWER = "更新の前に届いた回答です。";
const MATERIAL = "# 更新の前に作った教材\n\n本文です。";
const windows = process.platform === "win32";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "quri-update-"));
const outputDir = (version: string) => path.join(root, version);
const userData = path.join(root, "user-data");
const installDir = path.join(root, "installed");
const installed = path.join(installDir, windows ? `${PRODUCT}.exe` : `${PRODUCT}.AppImage`);

async function until(what: string, done: () => boolean | Promise<boolean>, timeout = UPDATE_TIMEOUT_MS): Promise<void> {
  const deadline = Date.now() + timeout;
  while (!(await done())) {
    if (Date.now() > deadline) throw new Error(`時間内に終わりませんでした: ${what}`);
    await sleep(500);
  }
}

async function serveUpdates(): Promise<{ url: string; close(): void }> {
  const server = http.createServer((request, response) => {
    const requested = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname).slice(1);
    const name = fs.readdirSync(outputDir(NEW)).find((entry) => entry === requested);
    if (!name) {
      response.writeHead(404).end();
      return;
    }
    const file = path.join(outputDir(NEW), name);
    response.writeHead(200, { "content-length": fs.statSync(file).size });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, close: () => void server.close() };
}

async function build(version: string, updateUrl: string): Promise<void> {
  const args = [
    createRequire(import.meta.url).resolve("electron-builder/cli.js"),
    ...(windows ? ["--win", "nsis"] : ["--linux", "AppImage"]),
    "--publish=never",
    `--config.extraMetadata.version=${version}`,
    `--config.directories.output=${outputDir(version)}`,
    "--config.appId=io.github.matsuolab.quri-update-check",
    `--config.productName=${PRODUCT}`,
    "--config.publish.provider=generic",
    `--config.publish.url=${updateUrl}`,
    // 中身は変わらないので、確かめるだけのビルドでは圧縮に時間をかけない
    "--config.compression=store",
  ];
  const child = spawn(process.execPath, args, { cwd: desktopDir, stdio: "inherit" });
  const code = await new Promise((resolve) => child.on("close", resolve));
  assert.equal(code, 0, `${version} のビルドに失敗しました`);
}

// NSIS は、パスを引用符なしで最後に渡す引数（/D・_?=）を持つ
function runNsis(file: string, args: string[]): void {
  const { status, error } = spawnSync(file, args, { windowsVerbatimArguments: true });
  if (error) throw error;
  assert.equal(status, 0, `${path.basename(file)} が失敗しました（終了コード ${status}）`);
}

function install(): void {
  const extension = windows ? ".exe" : ".AppImage";
  const name = fs.readdirSync(outputDir(OLD)).find((file) => file.endsWith(extension));
  assert(name, `${OLD} のビルドがありません`);
  fs.mkdirSync(installDir, { recursive: true });
  if (windows) runNsis(path.join(outputDir(OLD), name), ["/S", `/D=${installDir}`]);
  else fs.copyFileSync(path.join(outputDir(OLD), name), installed);
}

const POWERSHELL = String.raw`${process.env.SystemRoot}\System32\WindowsPowerShell\v1.0\powershell.exe`;
const powershell = (command: string) =>
  execFileSync(POWERSHELL, ["-NoProfile", "-NonInteractive", "-Command", command], { encoding: "utf8" }).trim();

function replaced(): boolean {
  if (!windows) {
    return fs.statSync(installed).size > 0 && !sameFile(installed, OLD);
  }
  // 入れ替えの途中で開くと壊れるので、インストーラーが終わるのも待つ
  const running = powershell("@(Get-CimInstance Win32_Process | ? { $_.CommandLine -like '*--updated*' -and $_.Name -ne 'powershell.exe' }).Count");
  if (running !== "0" || !fs.existsSync(installed)) return false;
  return powershell(`(Get-Item '${installed}').VersionInfo.ProductVersion`).startsWith(NEW);
}

function sameFile(file: string, version: string): boolean {
  const name = fs.readdirSync(outputDir(version)).find((entry) => entry.endsWith(".AppImage"));
  return !!name && fs.readFileSync(file).equals(fs.readFileSync(path.join(outputDir(version), name)));
}

async function launch(fakes: Fakes): Promise<ElectronApplication> {
  const inherited = Object.entries(process.env).filter((entry): entry is [string, string] => entry[1] !== undefined);
  const app = await electron.launch({
    executablePath: installed,
    args: [`--user-data-dir=${userData}`, ...(windows ? [] : ["--no-sandbox"])],
    env: {
      ...Object.fromEntries(inherited),
      APPIMAGE_EXTRACT_AND_RUN: "1",
      QURI_CLOUD_API_URL: fakes.url,
      QURI_CLOUD_MATERIALS_ORIGIN: fakes.url,
      QURI_CLOUD_AUTHKIT_DOMAIN: "auth.quri.invalid",
      QURI_CLOUD_AUTHKIT_CLIENT_ID: "client_update",
      QURI_DESKTOP_DATA_DIR: path.join(root, "backend"),
      QURI_VERIFY_FAKES_URL: fakes.url,
      PYTHONPATH: path.join(hooksDir, "python"),
    },
    timeout: 60_000,
  });
  app.process().stderr?.on("data", (chunk: Buffer) => process.stderr.write(chunk));
  return app;
}

const api = (app: ElectronApplication, pathname: string, body?: object): Promise<string> =>
  app.evaluate(
    async ({ net }, [url, payload]) => {
      const response = await net.fetch(url, payload ? { method: "POST", headers: { "content-type": "application/json" }, body: payload } : {});
      const text = await response.text();
      if (!response.ok) throw new Error(`${url}: ${response.status} ${text}`);
      return text;
    },
    [`app://quri${pathname}`, body ? JSON.stringify(body) : ""] as const,
  );

interface Saved {
  threads: unknown;
  thread: unknown;
  artifacts: unknown;
  artifact: unknown;
}

async function read(app: ElectronApplication): Promise<Saved> {
  const get = async (pathname: string): Promise<unknown> => JSON.parse(await api(app, pathname));
  const { threads } = (await get("/v1/threads")) as { threads: { id: string }[] };
  const { items: artifacts } = (await get("/v1/artifacts")) as { items: { id: string }[] };
  assert.equal(threads.length, 1, "会話が 1 つではありません");
  assert.equal(artifacts.length, 1, "教材が 1 つではありません");
  return {
    threads,
    thread: await get(`/v1/threads/${threads[0].id}`),
    artifacts,
    artifact: await get(`/v1/artifacts/${artifacts[0].id}`),
  };
}

const version = (app: ElectronApplication) => app.evaluate(({ app: electronApp }) => electronApp.getVersion());

async function main(): Promise<void> {
  const updates = await serveUpdates();
  const fakes = await startFakes(() => undefined);
  let app: ElectronApplication | undefined;
  try {
    await Promise.all([build(OLD, updates.url), build(NEW, updates.url)]);
    install();

    app = await launch(fakes);
    assert.equal(await version(app), OLD);
    // 案内には「あとで」と答え、終了したときに入れ替えさせる
    await app.evaluate(({ dialog }) => {
      const shown: string[] = [];
      Object.assign(globalThis, { shownDialogs: shown });
      dialog.showMessageBox = ((_window: unknown, options: { message: string }) => {
        shown.push(options.message);
        return Promise.resolve({ response: 1, checkboxChecked: false });
      }) as typeof dialog.showMessageBox;
    });
    const page = await app.firstWindow();
    await page.evaluate(() => window.desktop.connectApiKey("sk-verify-update"));
    fakes.openai.enqueue([{ type: "tool_call", name: "write_markdown_artifact", arguments: { title: "更新の教材", markdown: MATERIAL } }]);
    fakes.openai.enqueue([{ type: "text", text: ANSWER }]);
    await api(app, "/v1/chat", { message: QUESTION, request_token: crypto.randomUUID() });
    const before = await read(app);
    for (const text of [QUESTION, ANSWER]) assert(JSON.stringify(before.thread).includes(text), `会話に「${text}」がありません`);
    assert(JSON.stringify(before.artifact).includes(JSON.stringify(MATERIAL).slice(1, -1)), "教材に本文がありません");

    const running = app;
    await until("新しい版のダウンロード", () =>
      running.evaluate(() => (globalThis as unknown as { shownDialogs: string[] }).shownDialogs.length > 0),
    );
    await app.close();
    app = undefined;
    await until("入れ替え", replaced);

    app = await launch(fakes);
    assert.equal(await version(app), NEW);
    assert.deepEqual(await read(app), before);
    console.log(`${OLD} から ${NEW} に更新し、会話と教材が残っていることを確かめました`);
  } finally {
    await app?.close();
    await fakes.close();
    updates.close();
    if (windows && fs.existsSync(installDir)) {
      const uninstaller = fs.readdirSync(installDir).find((name) => name.startsWith("Uninstall"));
      // _?= を付けると、自分を別の場所に写さずに終わるまで待つ
      if (uninstaller) runNsis(path.join(installDir, uninstaller), ["/S", `_?=${installDir}`]);
    }
    fs.rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 1000 });
  }
}

await main();
