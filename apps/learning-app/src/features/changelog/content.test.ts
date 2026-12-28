import { describe, expect, it } from 'vitest'
import { changelogEntries } from './content'

describe('changelogEntries の id', () => {
  const ids = changelogEntries.map((entry) => entry.id)

  it('エントリごとに異なる', () => {
    expect(ids).toEqual([...new Set(ids)])
  })

  it('年月のあとに、英小文字と数字をハイフンでつないだ名前を続ける', () => {
    const format = /^\d{4}-(0[1-9]|1[0-2])-[a-z][a-z0-9]*(-[a-z0-9]+)*$/
    expect(ids.filter((id) => !format.test(id))).toEqual([])
  })
})
