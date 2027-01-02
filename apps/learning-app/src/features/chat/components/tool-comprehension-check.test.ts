import { describe, expect, it } from 'vitest'
import type { ToolStep } from '../stores/chatStore'
import { isWithheldCheck } from './tool-comprehension-check'

const step = (changes: Partial<ToolStep>): ToolStep => ({
  toolCallId: 'call-1',
  toolName: 'start_comprehension_check',
  status: 'completed',
  ...changes,
})
const result = (body: object) => ({ result: JSON.stringify(body) })

describe('isWithheldCheck', () => {
  it.each<[string, ToolStep, boolean]>([
    ['出したチェック', step({ output: result({ status: 'asked', check_id: 'c' }) }), false],
    ['作っている途中', step({ status: 'running' }), false],
    ['断られたチェック', step({ output: result({ status: 'refused' }) }), true],
    ['引数の誤りで受け付けなかった呼び出し', step({ output: { result: '1 error' } }), true],
    ['ほかのツール', step({ toolName: 'update_project' }), false],
  ])('%s', (_name, given, withheld) => {
    expect(isWithheldCheck(given)).toBe(withheld)
  })
})
