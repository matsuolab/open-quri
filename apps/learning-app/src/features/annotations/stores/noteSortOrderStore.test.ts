import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useNoteSortOrderStore } from './noteSortOrderStore'

const STORAGE_KEY = 'quri-note-sort-order'

describe('noteSortOrderStore', () => {
  beforeEach(() => {
    useNoteSortOrderStore.persist.clearStorage()
    useNoteSortOrderStore.setState({ sortOrder: 'newest' })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('選んだ並び順を端末に保存し、再読み込み相当の hydration 後も復元する', async () => {
    useNoteSortOrderStore.getState().setSortOrder('page')
    const persisted = window.localStorage.getItem(STORAGE_KEY)
    useNoteSortOrderStore.setState({ sortOrder: 'newest' })
    window.localStorage.setItem(STORAGE_KEY, persisted!)

    await useNoteSortOrderStore.persist.rehydrate()

    expect(useNoteSortOrderStore.getState().sortOrder).toBe('page')
  })

  it('保存値が知らない並び順なら既定の新着順のまま', async () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ state: { sortOrder: 'oldest' }, version: 0 })
    )

    await useNoteSortOrderStore.persist.rehydrate()

    expect(useNoteSortOrderStore.getState().sortOrder).toBe('newest')
  })

  it('保存に失敗しても、並び順の切り替えは続ける', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('quota exceeded', 'QuotaExceededError')
    })

    expect(() => useNoteSortOrderStore.getState().setSortOrder('page')).not.toThrow()
    expect(useNoteSortOrderStore.getState().sortOrder).toBe('page')
  })
})
