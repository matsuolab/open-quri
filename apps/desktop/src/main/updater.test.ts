// 新しい版の確認・ダウンロードと、入れ替えの案内のテスト
import { EventEmitter } from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { BrowserWindow } from "electron";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const app = { isPackaged: true };
const showMessageBox = vi.fn();
const autoUpdater = Object.assign(new EventEmitter(), {
  checkForUpdates: vi.fn(),
  quitAndInstall: vi.fn(),
});
vi.mock("electron", () => ({ app, dialog: { showMessageBox } }));
vi.mock("electron-updater", () => ({ autoUpdater }));

const { startUpdater } = await import("./updater");

const HOUR_MS = 60 * 60 * 1000;
const window = { isDestroyed: () => false } as BrowserWindow;
const RESTART = { response: 0 };
const LATER = { response: 1 };

describe("startUpdater", () => {
  let resources: string;
  const downloaded = (version: string) => autoUpdater.emit("update-downloaded", { version });
  const settle = () => vi.advanceTimersByTimeAsync(0);

  beforeEach(() => {
    vi.useFakeTimers();
    resources = fs.mkdtempSync(path.join(os.tmpdir(), "quri-updater-"));
    fs.writeFileSync(path.join(resources, "app-update.yml"), "provider: generic\n");
    Object.defineProperty(process, "resourcesPath", { value: resources, configurable: true });
    app.isPackaged = true;
    autoUpdater.checkForUpdates.mockReset().mockResolvedValue(null);
    autoUpdater.quitAndInstall.mockReset();
    showMessageBox.mockReset().mockResolvedValue(LATER);
  });

  afterEach(() => {
    vi.useRealTimers();
    autoUpdater.removeAllListeners();
    fs.rmSync(resources, { recursive: true, force: true });
  });

  it("起動したときと、開いたままの間も数時間ごとに確認する", async () => {
    startUpdater(() => window);
    expect(autoUpdater.checkForUpdates).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(24 * HOUR_MS);

    expect(autoUpdater.checkForUpdates.mock.calls.length).toBeGreaterThan(3);
  });

  it("配信先を同梱していないビルドでは確認しない", () => {
    fs.rmSync(path.join(resources, "app-update.yml"));
    startUpdater(() => window);
    expect(autoUpdater.checkForUpdates).not.toHaveBeenCalled();
  });

  it("開発用の起動では確認しない", () => {
    app.isPackaged = false;
    startUpdater(() => window);
    expect(autoUpdater.checkForUpdates).not.toHaveBeenCalled();
  });

  it("確認かダウンロードに失敗しても、次の確認を続ける", async () => {
    autoUpdater.checkForUpdates
      .mockRejectedValueOnce(new Error("offline"))
      .mockImplementationOnce(() => Promise.resolve({ downloadPromise: Promise.reject(new Error("interrupted")) }));
    startUpdater(() => window);

    await vi.advanceTimersByTimeAsync(24 * HOUR_MS);

    expect(autoUpdater.checkForUpdates.mock.calls.length).toBeGreaterThan(3);
    expect(showMessageBox).not.toHaveBeenCalled();
  });

  it("「再起動して更新」を選ぶと、入れ替えて開き直す", async () => {
    showMessageBox.mockResolvedValue(RESTART);
    startUpdater(() => window);

    downloaded("0.2.0");
    await settle();

    expect(showMessageBox).toHaveBeenCalledWith(
      window,
      expect.objectContaining({ message: expect.stringContaining("0.2.0") as string }),
    );
    // Windows でインストーラーの画面を出さず、終わったら開き直す
    expect(autoUpdater.quitAndInstall).toHaveBeenCalledWith(true, true);
  });

  it("「あとで」を選ぶと、アプリを終わらせない", async () => {
    startUpdater(() => window);

    downloaded("0.2.0");
    await settle();

    expect(showMessageBox).toHaveBeenCalledTimes(1);
    expect(autoUpdater.quitAndInstall).not.toHaveBeenCalled();
  });

  it("ダウンロードを終えたら、入れ替えるまで次の版を確認しない", async () => {
    startUpdater(() => window);
    downloaded("0.2.0");

    await vi.advanceTimersByTimeAsync(24 * HOUR_MS);

    expect(autoUpdater.checkForUpdates).toHaveBeenCalledTimes(1);
  });

  it("ウィンドウが閉じたあとに届いたら、案内を出さない", async () => {
    startUpdater(() => null);
    downloaded("0.2.0");
    await settle();
    expect(showMessageBox).not.toHaveBeenCalled();
  });
});
