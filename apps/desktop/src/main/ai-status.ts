// 準備画面に見せる、AI への接続の状態。接続の種類はバックエンド、保管の状態はメインプロセスが知っている
import type { BackendEvent } from "./backend";

function connectionOf(status: BackendEvent | null): AiConnectionKind | null {
  const connection = status?.connection;
  return connection === "chatgpt" || connection === "api_key" ? connection : null;
}

export function aiStatus(
  status: BackendEvent | null,
  storage: Record<AiConnectionKind, SecretStorage>,
): SetupStatus["ai"] {
  const connection = connectionOf(status);
  const unconnected = Object.values(storage).includes("unreadable") ? "unreadable" : "ok";
  return {
    connection,
    model: typeof status?.model === "string" ? status.model : "",
    storage: connection ? storage[connection] : unconnected,
  };
}
