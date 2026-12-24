import type { Client } from 'openapi-fetch'
import type { paths } from '@quri/contracts/types'
import type { NoteSaveFailure, NoteSender, NoteSendResult } from './noteAutosave'

const failed = (failure: NoteSaveFailure): NoteSendResult => ({ ok: false, failure })

const unreachable = { ok: false, failure: 'unreachable' } satisfies NoteSendResult
const outcomeUnknown = { ...unreachable, outcomeUnknown: true } satisfies NoteSendResult

function retryableFailure(status: number) {
  if (status === 401) return unreachable
  return status >= 500 ? outcomeUnknown : null
}

/** 起きないはずの応答（契約外、またはクライアントの不具合でしか起きない契約上のエラー）。送り直さずに止め、原因を残す */
function unexpected(
  operation: 'create' | 'update' | 'delete',
  noteId: string,
  status: number,
  errorCode?: string | null
): NoteSendResult {
  console.error('付箋を保存できませんでした', { operation, noteId, status, errorCode })
  return status >= 200 && status < 300
    ? { ok: false, failure: 'invalid', outcomeUnknown: true }
    : failed('invalid')
}

/** 通信が途切れて応答を読めなくても、サーバーへの書き込みが済んでいることがある */
async function sendOrUnreachable(send: () => Promise<NoteSendResult>): Promise<NoteSendResult> {
  try {
    return await send()
  } catch {
    return outcomeUnknown
  }
}

/** 教材の付箋の作成・更新・削除を送り、HTTP の結果を保存の状態に読み替える */
export function createNoteSender(client: Client<paths>, materialId: string): NoteSender {
  return {
    create: ({ id, body, page }) =>
      sendOrUnreachable(async () => {
        const { data, error, response } = await client.POST('/v1/materials/{material_id}/notes', {
          params: { path: { material_id: materialId } },
          body: {
            id,
            body,
            ...(page && { page: { document_id: page.documentId, page_number: page.pageNumber } }),
          },
        })
        if (data) return { ok: true, body: data.body, createdAt: data.created_at }
        const { status } = response
        const retryable = retryableFailure(status)
        if (retryable) return retryable
        if (status === 403 || status === 404) return failed('cannot_create')
        if (status === 409 && error?.error_code === 'annotation_limit_reached') {
          return failed('limit_reached')
        }
        if (status === 422) return failed('invalid')
        return unexpected('create', id, status, error?.error_code)
      }),

    update: (id, body) =>
      sendOrUnreachable(async () => {
        const { response } = await client.PATCH('/v1/notes/{note_id}', {
          params: { path: { note_id: id } },
          body: { body },
        })
        const { status } = response
        if (response.ok) return { ok: true }
        const retryable = retryableFailure(status)
        if (retryable) return retryable
        if (status === 404) return failed('deleted')
        if (status === 403) return failed('forbidden')
        if (status === 422) return failed('invalid')
        return unexpected('update', id, status)
      }),

    delete: (id) =>
      sendOrUnreachable(async () => {
        const { response } = await client.DELETE('/v1/notes/{note_id}', {
          params: { path: { note_id: id } },
        })
        const { status } = response
        // 別のタブなどで先に消えていても、消したいという結果は同じ
        if (response.ok || status === 404) return { ok: true }
        const retryable = retryableFailure(status)
        if (retryable) return retryable
        if (status === 403) return failed('forbidden')
        return unexpected('delete', id, status)
      }),
  }
}
