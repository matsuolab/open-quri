// learning-app の画面からクラウドへの要求の振り分けのテスト（Electron の net とトークンは偽物を渡す）
import { describe, expect, it, vi } from "vitest";
import type { Backend } from "./backend";
import type { AccessTokenResult } from "./cloud-auth";

const netFetch = vi.fn(async () => Response.json({ items: [] }));

vi.mock("electron", () => ({
  app: { isPackaged: false },
  net: { fetch: netFetch },
}));
vi.mock("./config", () => ({ cloudApiUrl: "https://api.example.test" }));

const { createHandler } = await import("./router");

function setup(token: AccessTokenResult) {
  netFetch.mockClear();
  const onLoginRequired = vi.fn();
  const onTokenRejected = vi.fn();
  const handle = createHandler({
    backend: {} as Backend,
    accessToken: async () => token,
    onLoginRequired,
    onTokenRejected,
  });
  return { handle, onLoginRequired, onTokenRejected };
}

const cloudRequest = () => new Request("app://quri/v1/users/me/courses");

describe("クラウドへの要求", () => {
  it("トークンを付けてクラウドへ送る", async () => {
    const { handle } = setup({ kind: "ok", token: "access-1" });

    const response = await handle(cloudRequest());

    expect(response.status).toBe(200);
    expect(netFetch).toHaveBeenCalledWith(
      "https://api.example.test/v1/users/me/courses",
      expect.objectContaining({ headers: expect.any(Headers) }),
    );
    const init = netFetch.mock.calls[0] as unknown as [
      string,
      { headers: Headers },
    ];
    expect(init[1].headers.get("authorization")).toBe("Bearer access-1");
  });

  it("ログインし直しが要るときは、クラウドに送らずに準備画面へ戻して 401 を返す", async () => {
    const { handle, onLoginRequired } = setup({ kind: "login_required" });

    const response = await handle(cloudRequest());

    expect(response.status).toBe(401);
    expect(netFetch).not.toHaveBeenCalled();
    expect(onLoginRequired).toHaveBeenCalledOnce();
  });

  it("AuthKit に届かず取り直せないときは、準備画面へ戻さずに 502 を返す", async () => {
    const { handle, onLoginRequired } = setup({ kind: "unavailable" });

    const response = await handle(cloudRequest());

    expect(response.status).toBe(502);
    expect(netFetch).not.toHaveBeenCalled();
    expect(onLoginRequired).not.toHaveBeenCalled();
  });

  it("どのコースにも所属していない人のコース一覧は、403 ではなく空の一覧にする", async () => {
    const { handle } = setup({ kind: "ok", token: "access-1" });
    netFetch.mockResolvedValueOnce(Response.json({ detail: "Not a member of any course" }, { status: 403 }));

    const response = await handle(cloudRequest());

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([]);
  });

  it.each([
    ["ほかの要求の 403", "/v1/courses/ml-101", 403],
    ["コース一覧の一時的な障害", "/v1/users/me/courses", 503],
  ])("%s は、そのまま画面に返す", async (_name, path, status) => {
    const { handle } = setup({ kind: "ok", token: "access-1" });
    netFetch.mockResolvedValueOnce(Response.json({ detail: "error" }, { status }));

    const response = await handle(new Request(`app://quri${path}`));

    expect(response.status).toBe(status);
    expect(await response.json()).toEqual({ detail: "error" });
  });
});

describe("バックエンドへの要求", () => {
  it.each([
    "/v1/threads",
    "/v1/artifacts/a",
    "/v1/projects",
    "/v1/projects/p/threads",
    "/v1/project-proposals/p/accept",
  ])("%s は、クラウドへ送らず手元のバックエンドに渡す", async (path) => {
    netFetch.mockClear();
    const request = vi.fn<Backend["request"]>((_method, _params, onEvent) => {
      onEvent?.({ event: "http_start", status: 204, headers: [] });
      return "1";
    });
    const handle = createHandler({
      backend: { request } as unknown as Backend,
      accessToken: async () => ({ kind: "ok", token: "access-1" }),
      onLoginRequired: vi.fn(),
      onTokenRejected: vi.fn(),
    });

    await handle(new Request(`app://quri${path}`));

    expect(netFetch).not.toHaveBeenCalled();
    expect(request).toHaveBeenCalledOnce();
  });
});
