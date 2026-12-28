// クラウドの Quri の API の代わり。learning-app の開発用のモック（MSW）を、そのまま HTTP で返す
import { createRequire } from "node:module";
import path from "node:path";
import { desktopDir } from "../paths.ts";

// vite と msw は learning-app の依存で、desktop からは型を読めない。使うものだけを書く
interface ViteServer {
  ssrLoadModule(id: string): Promise<unknown>;
  close(): Promise<void>;
}
interface Vite {
  createServer(config: object): Promise<ViteServer>;
}
interface Msw {
  getResponse(handlers: unknown[], request: Request, context: { baseUrl: string }): Promise<Response | undefined>;
}

// 受講中のコース一覧（/v1/users/me/courses）の返し方。normal ではモックのコースを返す
const CONDITIONS = ["normal", "no-courses", "courses-unavailable"] as const;
export type CloudCondition = (typeof CONDITIONS)[number];

export function parseCloudCondition(text: string): CloudCondition {
  const condition = CONDITIONS.find((name) => name === text);
  if (!condition) throw new Error(`cloud に渡せるのは ${CONDITIONS.join("・")} です`);
  return condition;
}

export interface Cloud {
  become(condition: CloudCondition): void;
  handle(request: Request): Promise<Response>;
  close(): Promise<void>;
}

export async function createCloud(): Promise<Cloud> {
  const appDir = path.join(desktopDir, "../learning-app");
  // モックと同じ msw を使うよう、learning-app から探す
  const require = createRequire(path.join(appDir, "package.json"));
  const { createServer } = (await import(require.resolve("vite"))) as Vite;
  const vite = await createServer({
    root: appDir,
    configFile: false,
    resolve: { alias: { "@": path.join(appDir, "src") } },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    appType: "custom",
    logLevel: "error",
  });
  const { handlers } = (await vite.ssrLoadModule("/src/mocks/handlers.ts")) as { handlers: unknown[] };
  const { getResponse } = (await vite.ssrLoadModule("msw")) as Msw;
  let condition: CloudCondition = "normal";
  return {
    become: (next) => {
      condition = next;
    },
    handle: async (request) => {
      if (new URL(request.url).pathname === "/v1/users/me/courses") {
        if (condition === "no-courses") {
          return Response.json({ detail: "Not a member of any course" }, { status: 403 });
        }
        if (condition === "courses-unavailable") {
          return Response.json({ detail: "Access context service temporarily unavailable" }, { status: 503 });
        }
      }
      const response = await getResponse(handlers, request, { baseUrl: new URL(request.url).origin });
      return response ?? Response.json({ detail: "動作確認用のクラウドにない要求です。" }, { status: 404 });
    },
    close: () => vite.close(),
  };
}
