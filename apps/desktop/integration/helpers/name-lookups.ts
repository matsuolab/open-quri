// 名前解決を頼まれたホスト名の集め方。名前解決だけの要求は受け口（sinks.ts）に届かないので、Chromium の通信の記録から読む
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import type { ElectronApplication, Page } from "playwright-core";

// 記録できていることの確かめに、囲いのない親のページから引かせる名前。.invalid なので、どの名前も実在しない
const RECORDED = "recorded.invalid";
// 守りを外したときに、名前解決が始まるまでを待つ長さ（守りが効いていれば、長さで結果は変わらない）
const GRACE_MS = 1_000;

// 名前解決を頼まれたことの記録。読み込みを頼んだだけの URL も別の種類の記録に残るので、種類で見分ける
const LOOKUP = "HOST_RESOLVER_MANAGER_REQUEST";

interface NetLog {
  constants: { logEventTypes: Record<string, number> };
  events: { type: number; params?: { host?: string } }[];
}

/** 通信の記録の中で、名前解決を頼まれた .invalid のホスト名。何も記録できていなければ、守りが効いたことにせず落とす */
export function lookedUpIn(netLog: string): string[] {
  const { constants, events } = JSON.parse(netLog) as NetLog;
  const lookup = constants.logEventTypes[LOOKUP];
  if (lookup === undefined) throw new Error(`通信の記録に ${LOOKUP} の種類がありません`);
  const names = new Set(
    events
      .flatMap(({ type, params }) =>
        type === lookup && params?.host ? [new URL(params.host).hostname] : [],
      )
      .filter((name) => name.endsWith(".invalid")),
  );
  if (!names.delete(RECORDED)) throw new Error("名前解決を記録できていません");
  return [...names];
}

/** act の間に名前解決を頼まれた .invalid のホスト名 */
export async function lookedUpNames(
  app: ElectronApplication,
  page: Page,
  act: () => Promise<void>,
): Promise<string[]> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "quri-net-log-"));
  const file = path.join(dir, "net-log.json");
  try {
    await app.evaluate(({ session }, log) => session.defaultSession.netLog.startLogging(log), file);
    await act();
    await delay(GRACE_MS);
    await page.evaluate((host) => fetch(`https://${host}/`).catch(() => undefined), RECORDED);
    await app.evaluate(({ session }) => session.defaultSession.netLog.stopLogging());
    return lookedUpIn(fs.readFileSync(file, "utf8"));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
