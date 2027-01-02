import { describe, expect, it } from "vitest";
import { lookedUpIn } from "./name-lookups";

const LOOKUP = 1;
const PAGE_REQUEST = 2;

const netLog = (events: object[]) =>
  JSON.stringify({
    constants: {
      logEventTypes: { HOST_RESOLVER_MANAGER_REQUEST: LOOKUP, URL_REQUEST_START_JOB: PAGE_REQUEST },
    },
    events,
  });
const lookup = (name: string) => ({ type: LOOKUP, params: { host: `https://${name}` } });
const pageRequest = (name: string) => ({ type: PAGE_REQUEST, params: { url: `https://${name}/` } });

describe("通信の記録から、名前解決を頼まれたホスト名を読む", () => {
  it("名前解決の記録にある .invalid の名前を、確かめのための名前を除いて重複なく返す", () => {
    const log = netLog([
      lookup("leak.invalid"),
      lookup("leak.invalid"),
      lookup("unrelated.test"),
      { type: LOOKUP },
      pageRequest("requested-only.invalid"),
      lookup("recorded.invalid"),
    ]);

    expect(lookedUpIn(log)).toEqual(["leak.invalid"]);
  });

  it("確かめのための名前が、名前解決ではない記録にしかなければ落とす", () => {
    const log = netLog([pageRequest("recorded.invalid")]);

    expect(() => lookedUpIn(log)).toThrow("名前解決を記録できていません");
  });

  it("名前解決の記録の種類がなくなっていれば落とす", () => {
    const log = JSON.stringify({
      constants: { logEventTypes: { URL_REQUEST_START_JOB: PAGE_REQUEST } },
      events: [pageRequest("recorded.invalid"), { params: { host: "https://recorded.invalid" } }],
    });

    expect(() => lookedUpIn(log)).toThrow("HOST_RESOLVER_MANAGER_REQUEST");
  });
});
