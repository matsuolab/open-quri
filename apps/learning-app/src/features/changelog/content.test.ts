import { describe, expect, it } from 'vitest'
import { changelogEntries } from './content'

describe('changelogEntries の id', () => {
  const ids = changelogEntries.map((entry) => entry.id)

  it('エントリごとに異なる', () => {
    expect(ids).toEqual([...new Set(ids)])
  })

  it('英小文字と数字をハイフンでつないだ形にする', () => {
    expect(ids.filter((id) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))).toEqual([])
  })
})
