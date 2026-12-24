import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createNoteAutosave, type NoteSender, type NoteSendResult } from './noteAutosave'

type Call =
  | { op: 'create'; id: string; body: string }
  | { op: 'update'; id: string; body: string }
  | { op: 'delete'; id: string }

/** 送信を記録し、テストが結果を返すまで終わらない送り手 */
function createFakeSender() {
  const calls: Call[] = []
  const pending: Array<(result: NoteSendResult) => void> = []
  const record = (call: Call) =>
    new Promise<NoteSendResult>((resolve) => {
      calls.push(call)
      pending.push(resolve)
    })
  const sender: NoteSender = {
    create: ({ id, body }) => record({ op: 'create', id, body }),
    update: (id, body) => record({ op: 'update', id, body }),
    delete: (id) => record({ op: 'delete', id }),
  }
  /** いちばん古い未完了の送信を終わらせ、後続の処理まで進める */
  const settle = async (result: NoteSendResult = { ok: true }) => {
    const resolve = pending.shift()
    if (!resolve) throw new Error('未完了の送信がない')
    resolve(result)
    await vi.advanceTimersByTimeAsync(0)
  }
  return { sender, calls, settle, inFlightCount: () => pending.length }
}

const PAGE = { documentId: 'doc-ja', pageNumber: 3 }

function setup() {
  const fake = createFakeSender()
  const onDeleted = vi.fn()
  const autosave = createNoteAutosave({
    sender: fake.sender,
    idleMs: 1000,
    intervalMs: 3000,
    onDeleted,
  })
  /** 書き換えて、止まるのを待たずに送らせる */
  const editAndFlush = async (...args: Parameters<typeof autosave.edit>) => {
    autosave.edit(...args)
    autosave.flushAll()
    await vi.advanceTimersByTimeAsync(0)
  }
  return { ...fake, autosave, editAndFlush, onDeleted }
}

const existing = (id: string, body: string) => ({
  id,
  body,
  page: PAGE,
  createdAt: '2026-11-01T00:00:00Z',
})

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('noteAutosave の新しい付箋', () => {
  it('入力が止まって 1 秒たつと作成を送る', async () => {
    const { autosave, calls } = setup()
    autosave.startNew('n1', PAGE, '2026-11-27T00:00:00Z')

    autosave.edit('n1', 'あ')
    await vi.advanceTimersByTimeAsync(999)
    expect(calls).toEqual([])
    await vi.advanceTimersByTimeAsync(1)

    expect(calls).toEqual([{ op: 'create', id: 'n1', body: 'あ' }])
  })

  it('空白（半角・全角スペース・改行）だけの間は作成を送らず、そのまま欄を離れたら送らずに捨てる', async () => {
    const { autosave, calls } = setup()
    autosave.startNew('n1', PAGE, '2026-11-27T00:00:00Z')

    autosave.edit('n1', ' \u3000\n')
    await vi.advanceTimersByTimeAsync(10000)
    autosave.flushAll()
    expect(calls).toEqual([])
    expect(autosave.hasUnsaved()).toBe(false)

    autosave.blur('n1')
    await vi.advanceTimersByTimeAsync(10000)

    expect(calls).toEqual([])
    expect(autosave.getSnapshot().has('n1')).toBe(false)
  })
})

describe('noteAutosave の保存のタイミング', () => {
  it('打ち続けていても 3 秒おきに保存する', async () => {
    const { autosave, calls, settle } = setup()
    let body = ''
    // 0.5 秒おきに 1 字ずつ打ち、1 秒の停止が来ないようにする
    const typeFor = async (ms: number) => {
      for (let elapsed = 0; elapsed < ms; elapsed += 500) {
        body += 'a'
        autosave.edit('n1', body, existing('n1', ''))
        await vi.advanceTimersByTimeAsync(500)
      }
    }

    await typeFor(3000)
    expect(calls).toEqual([{ op: 'update', id: 'n1', body: 'aaaaaa' }])
    await settle()
    await typeFor(3000)

    expect(calls).toHaveLength(2)
  })

  it('flushAll は送っていない変更をすべてすぐ送る', async () => {
    const { autosave, calls } = setup()
    autosave.edit('n1', '変更1', existing('n1', '元1'))
    autosave.edit('n2', '変更2', existing('n2', '元2'))

    autosave.flushAll()
    await vi.advanceTimersByTimeAsync(0)

    expect(calls).toEqual([
      { op: 'update', id: 'n1', body: '変更1' },
      { op: 'update', id: 'n2', body: '変更2' },
    ])
  })

  it('保存済みの本文と同じなら送らない', async () => {
    const { autosave, calls } = setup()
    autosave.edit('n1', '変更', existing('n1', '元'))
    autosave.edit('n1', '元')

    autosave.flushAll()
    await vi.advanceTimersByTimeAsync(10000)

    expect(calls).toEqual([])
    expect(autosave.hasUnsaved()).toBe(false)
  })

  it('送信中に変わった分は、前の送信が終わってから送る（同時に 2 つ送らない）', async () => {
    const { autosave, editAndFlush, calls, settle, inFlightCount } = setup()
    await editAndFlush('n1', '1', existing('n1', ''))

    autosave.edit('n1', '12')
    autosave.flushAll()
    await vi.advanceTimersByTimeAsync(5000)
    expect(inFlightCount()).toBe(1)

    await settle()

    expect(calls).toEqual([
      { op: 'update', id: 'n1', body: '1' },
      { op: 'update', id: 'n1', body: '12' },
    ])
  })

  it('10000 字を超えている間は送らず、10000 字以内に戻すと送る', async () => {
    const { autosave, calls } = setup()
    autosave.edit('n1', 'a'.repeat(10001), existing('n1', ''))
    await vi.advanceTimersByTimeAsync(5000)
    autosave.flushAll()
    expect(calls).toEqual([])
    expect(autosave.hasUnsaved()).toBe(true)

    autosave.edit('n1', 'a'.repeat(10000))
    await vi.advanceTimersByTimeAsync(1000)

    expect(calls).toEqual([{ op: 'update', id: 'n1', body: 'a'.repeat(10000) }])
  })
})

describe('noteAutosave の失敗', () => {
  it('通信エラー・サーバー障害は「保存できていません」にして、数秒おきに送り直す', async () => {
    const { autosave, editAndFlush, calls, settle } = setup()
    await editAndFlush('n1', '変更', existing('n1', '元'))

    await settle({ ok: false, failure: 'unreachable' })
    expect(autosave.getSnapshot().get('n1')?.saveStatus).toBe('unreachable')
    await vi.advanceTimersByTimeAsync(3000)
    expect(calls).toHaveLength(2)
    await settle()

    expect(autosave.getSnapshot().has('n1')).toBe(false)
    await vi.advanceTimersByTimeAsync(10000)
    expect(calls).toHaveLength(2)
  })

  it('通信エラーの送り直しの間も「保存できていません」のままにする', async () => {
    const { autosave, editAndFlush, settle, inFlightCount } = setup()
    await editAndFlush('n1', '変更', existing('n1', '元'))
    await settle({ ok: false, failure: 'unreachable' })

    await vi.advanceTimersByTimeAsync(3000)

    expect(inFlightCount()).toBe(1)
    expect(autosave.getSnapshot().get('n1')?.saveStatus).toBe('unreachable')
  })

  it.each(['返事が来る前', '返事が来ないと分かった後'])(
    '更新を送った後、%sに元の本文へ戻しても、今の本文を更新する',
    async (when) => {
      const { autosave, editAndFlush, calls, settle } = setup()
      await editAndFlush('n1', '変更', existing('n1', '元'))

      if (when === '返事が来る前') autosave.edit('n1', '元')
      await settle({ ok: false, failure: 'unreachable', outcomeUnknown: true })
      if (when === '返事が来ないと分かった後') autosave.edit('n1', '元')
      await vi.advanceTimersByTimeAsync(3000)

      expect(calls).toEqual([
        { op: 'update', id: 'n1', body: '変更' },
        { op: 'update', id: 'n1', body: '元' },
      ])
      await settle()
      expect(autosave.hasUnsaved()).toBe(false)
    }
  )

  it.each(['応答の前', '応答の後'])(
    '更新が認証で断られたとき、%sに元の本文へ戻せば未保存の変更は無い',
    async (when) => {
      const { autosave, editAndFlush, calls, settle } = setup()
      await editAndFlush('n1', '変更', existing('n1', '元'))

      if (when === '応答の前') autosave.edit('n1', '元')
      await settle({ ok: false, failure: 'unreachable' })
      if (when === '応答の後') autosave.edit('n1', '元')
      await vi.advanceTimersByTimeAsync(3000)

      expect(calls).toEqual([{ op: 'update', id: 'n1', body: '変更' }])
      expect(autosave.hasUnsaved()).toBe(false)
    }
  )

  it.each(['deleted', 'forbidden', 'invalid'] as const)(
    '更新が %s で断られたら送り直さず、入力は残す',
    async (failure) => {
      const { autosave, editAndFlush, calls, settle } = setup()
      await editAndFlush('n1', '変更', existing('n1', '元'))

      await settle({ ok: false, failure })
      await vi.advanceTimersByTimeAsync(10000)
      autosave.flushAll()

      expect(calls).toHaveLength(1)
      expect(autosave.getSnapshot().get('n1')).toMatchObject({ body: '変更', saveStatus: failure })
      expect(autosave.hasUnsaved()).toBe(true)
    }
  )

  it.each(['cannot_create', 'limit_reached'] as const)(
    '作成が %s で断られたら送り直さず、入力は残す',
    async (failure) => {
      const { autosave, editAndFlush, calls, settle } = setup()
      autosave.startNew('n1', PAGE, '2026-11-27T00:00:00Z')
      await editAndFlush('n1', '書きかけ')

      await settle({ ok: false, failure })
      autosave.edit('n1', '書きかけを続ける')
      await vi.advanceTimersByTimeAsync(10000)

      expect(calls).toHaveLength(1)
      expect(autosave.getSnapshot().get('n1')).toMatchObject({
        body: '書きかけを続ける',
        saveStatus: failure,
      })
    }
  )

  it('内容が不正（422）で断られた後に書き直すと、また送る', async () => {
    const { autosave, editAndFlush, calls, settle } = setup()
    await editAndFlush('n1', '不正', existing('n1', '元'))
    await settle({ ok: false, failure: 'invalid' })

    autosave.edit('n1', '直した')
    await vi.advanceTimersByTimeAsync(1000)

    expect(calls).toEqual([
      { op: 'update', id: 'n1', body: '不正' },
      { op: 'update', id: 'n1', body: '直した' },
    ])
  })
})

describe('noteAutosave の削除', () => {
  it('欄にカーソルがある間は空にしても消さず、離れたときに空なら削除を送る', async () => {
    const { autosave, calls, settle, onDeleted } = setup()
    autosave.edit('n1', '', existing('n1', '元'))
    await vi.advanceTimersByTimeAsync(10000)
    expect(calls).toEqual([])

    autosave.blur('n1')
    await vi.advanceTimersByTimeAsync(0)
    expect(calls).toEqual([{ op: 'delete', id: 'n1' }])
    await settle()

    expect(onDeleted).toHaveBeenCalledWith('n1')
    expect(autosave.getSnapshot().has('n1')).toBe(false)
  })

  it('削除は送信中の作成が終わってから送る', async () => {
    const { autosave, editAndFlush, calls, settle } = setup()
    autosave.startNew('n1', PAGE, '2026-11-27T00:00:00Z')
    await editAndFlush('n1', 'あ')

    autosave.requestDelete('n1')
    await vi.advanceTimersByTimeAsync(0)
    expect(calls).toHaveLength(1)
    await settle()

    expect(calls).toEqual([
      { op: 'create', id: 'n1', body: 'あ' },
      { op: 'delete', id: 'n1' },
    ])
  })

  it('更新の送信中に空欄を離れてから書き直すと、削除せずに書き直した本文を送る', async () => {
    const { autosave, calls, settle } = setup()
    autosave.edit('n1', '更新中の本文', existing('n1', '元'))
    autosave.blur('n1')

    autosave.edit('n1', '')
    autosave.blur('n1')
    autosave.edit('n1', '書き直し')
    autosave.blur('n1')

    await settle()

    expect(calls).toEqual([
      { op: 'update', id: 'n1', body: '更新中の本文' },
      { op: 'update', id: 'n1', body: '書き直し' },
    ])
  })

  it('作成されていない付箋の削除は送らずに一覧から消す', async () => {
    const { autosave, editAndFlush, calls, settle, onDeleted } = setup()
    autosave.startNew('n1', PAGE, '2026-11-27T00:00:00Z')
    await editAndFlush('n1', '書きかけ')
    await settle({ ok: false, failure: 'limit_reached' })

    autosave.requestDelete('n1')
    await vi.advanceTimersByTimeAsync(0)

    expect(calls).toHaveLength(1)
    expect(onDeleted).not.toHaveBeenCalled()
    expect(autosave.getSnapshot().has('n1')).toBe(false)
  })

  it.each(['削除を確定する', '空にして欄を離れる'])(
    '作成の返事が来ず、%sと、同じ ID の削除が終わるまで未保存として扱う',
    async (action) => {
      const { autosave, calls, editAndFlush, settle } = setup()
      autosave.startNew('n1', PAGE, '2026-11-27T00:00:00Z')
      await editAndFlush('n1', '書きかけ')
      await settle({ ok: false, failure: 'unreachable', outcomeUnknown: true })

      if (action === '削除を確定する') {
        autosave.requestDelete('n1')
      } else {
        autosave.edit('n1', '')
        autosave.blur('n1')
      }

      expect(calls).toEqual([
        { op: 'create', id: 'n1', body: '書きかけ' },
        { op: 'delete', id: 'n1' },
      ])
      expect(autosave.hasUnsaved()).toBe(true)
      await settle()
      expect(autosave.getSnapshot().has('n1')).toBe(false)
      expect(autosave.hasUnsaved()).toBe(false)
    }
  )

  it('作成の返事を失った後の再送が断られても、最初に送った ID で削除する', async () => {
    const { autosave, calls, editAndFlush, settle } = setup()
    autosave.startNew('n1', PAGE, '2026-11-27T00:00:00Z')
    await editAndFlush('n1', '書きかけ')
    await settle({ ok: false, failure: 'unreachable', outcomeUnknown: true })
    await vi.advanceTimersByTimeAsync(3000)
    await settle({ ok: false, failure: 'cannot_create' })

    autosave.requestDelete('n1')

    expect(calls).toEqual([
      { op: 'create', id: 'n1', body: '書きかけ' },
      { op: 'create', id: 'n1', body: '書きかけ' },
      { op: 'delete', id: 'n1' },
    ])
  })

  it('一覧からも消えている付箋（別のタブで削除済み）の削除は、何も送らずに終える', async () => {
    const { autosave, calls } = setup()

    expect(() => autosave.requestDelete('gone')).not.toThrow()
    await vi.advanceTimersByTimeAsync(0)

    expect(calls).toEqual([])
  })

  it('空にして離れた削除が送れない間に書き直したら、削除をやめて書き直した本文を保存する', async () => {
    const { autosave, calls, settle } = setup()
    autosave.edit('n1', '', existing('n1', '元'))
    autosave.blur('n1')
    await vi.advanceTimersByTimeAsync(0)
    await settle({ ok: false, failure: 'unreachable' })

    autosave.edit('n1', '書き直し')
    await vi.advanceTimersByTimeAsync(1000)

    expect(calls).toEqual([
      { op: 'delete', id: 'n1' },
      { op: 'update', id: 'n1', body: '書き直し' },
    ])
  })

  it('確認で選んだ削除は、送れない間に書き換えても取りやめない', async () => {
    const { autosave, calls, settle } = setup()
    autosave.requestDelete('n1', existing('n1', '元'))
    await vi.advanceTimersByTimeAsync(0)
    await settle({ ok: false, failure: 'unreachable' })

    autosave.edit('n1', '書き換え')
    await vi.advanceTimersByTimeAsync(3000)

    expect(calls).toEqual([
      { op: 'delete', id: 'n1' },
      { op: 'delete', id: 'n1' },
    ])
  })

  it('確認で選んだ削除が通信エラーなら、削除中のまま残して数秒おきに送り直す', async () => {
    const { autosave, calls, settle } = setup()
    autosave.requestDelete('n1', existing('n1', '元'))
    await vi.advanceTimersByTimeAsync(0)
    await settle({ ok: false, failure: 'unreachable' })

    expect(autosave.getSnapshot().get('n1')).toMatchObject({
      saveStatus: 'unreachable',
      isDeleting: true,
    })
    await vi.advanceTimersByTimeAsync(3000)
    expect(calls).toEqual([
      { op: 'delete', id: 'n1' },
      { op: 'delete', id: 'n1' },
    ])
  })
})

describe('noteAutosave の未保存の判定', () => {
  it('送信中・送っていない変更・失敗が残っている間は未保存とする', async () => {
    const { autosave, settle } = setup()
    expect(autosave.hasUnsaved()).toBe(false)

    autosave.edit('n1', '変更', existing('n1', '元'))
    expect(autosave.hasUnsaved()).toBe(true)
    autosave.flushAll()
    await vi.advanceTimersByTimeAsync(0)
    expect(autosave.hasUnsaved()).toBe(true)
    await settle()

    expect(autosave.hasUnsaved()).toBe(false)
  })
})

describe('noteAutosave の作成の結果', () => {
  it('同じ ID の付箋が既にあった（本文は上書きされない）ときは、サーバーの本文との違いを次の周期で更新する', async () => {
    const { autosave, editAndFlush, calls, settle } = setup()
    autosave.startNew('n1', PAGE, '2026-11-27T00:00:00Z')
    await editAndFlush('n1', '新しい本文')

    await settle({ ok: true, body: '前に作られた本文', createdAt: '2026-11-26T00:00:00Z' })
    expect(autosave.getSnapshot().get('n1')?.createdAt).toBe('2026-11-26T00:00:00Z')
    await vi.advanceTimersByTimeAsync(3000)

    expect(calls).toEqual([
      { op: 'create', id: 'n1', body: '新しい本文' },
      { op: 'update', id: 'n1', body: '新しい本文' },
    ])
  })
})

describe('noteAutosave で画面を離れる', () => {
  it('leaveAll は全部の欄を離れたのと同じく、空の作成済み付箋は消し、ほかはすぐ送る', async () => {
    const { autosave, calls } = setup()
    autosave.edit('n1', '', existing('n1', '元1'))
    autosave.edit('n2', '変更2', existing('n2', '元2'))

    autosave.leaveAll()
    await vi.advanceTimersByTimeAsync(0)

    expect(calls).toEqual([
      { op: 'delete', id: 'n1' },
      { op: 'update', id: 'n2', body: '変更2' },
    ])
  })

  it('whenSettled は、送信中のものと、その後に続けて送るものが終わってから解決する', async () => {
    const { autosave, editAndFlush, settle } = setup()
    await editAndFlush('n1', '1', existing('n1', ''))
    autosave.edit('n1', '12')
    autosave.flushAll()
    const settled = vi.fn()
    void autosave.whenSettled().then(settled)

    await settle()
    expect(settled).not.toHaveBeenCalled()
    await settle()

    expect(settled).toHaveBeenCalled()
  })
})

describe('noteAutosave を止める', () => {
  it('画面が外れても、送信中に追記して離れた本文は先行送信の成功後に送る', async () => {
    const { autosave, calls, settle } = setup()
    autosave.edit('n1', '最初の変更', existing('n1', '元'))
    autosave.flushAll()
    autosave.edit('n1', '最初の変更と追記')

    // useMaterialNotes のアンマウントと同じ順序で、送信を促してから停止する
    autosave.leaveAll()
    autosave.stop()
    expect(calls).toEqual([{ op: 'update', id: 'n1', body: '最初の変更' }])
    await settle()

    expect(calls).toEqual([
      { op: 'update', id: 'n1', body: '最初の変更' },
      { op: 'update', id: 'n1', body: '最初の変更と追記' },
    ])
    await settle()
    expect(autosave.hasUnsaved()).toBe(false)
    await vi.advanceTimersByTimeAsync(10000)
    expect(calls).toHaveLength(2)
  })

  it('stop の後は新しいきっかけでは送らず、start で再開すると次のきっかけから送る', async () => {
    const { autosave, calls } = setup()
    autosave.edit('n1', '変更', existing('n1', '元'))

    autosave.stop()
    await vi.advanceTimersByTimeAsync(10000)
    autosave.flushAll()
    expect(calls).toEqual([])

    autosave.start()
    autosave.flushAll()
    await vi.advanceTimersByTimeAsync(0)

    expect(calls).toEqual([{ op: 'update', id: 'n1', body: '変更' }])
  })
})

describe('noteAutosave の作成の通知', () => {
  it('作成に成功した付箋に登録した通知だけを呼ぶ', async () => {
    const { autosave, editAndFlush, settle } = setup()
    const onCreated = vi.fn()
    autosave.startNew('n1', PAGE, '2026-11-27T00:00:00Z', onCreated)
    await editAndFlush('n1', 'あ')
    await settle()

    autosave.startNew('n2', PAGE, '2026-11-27T00:00:00Z')
    await editAndFlush('n2', 'い')
    await settle()

    expect(onCreated).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ id: 'n1', page: PAGE })
    )
  })
})
