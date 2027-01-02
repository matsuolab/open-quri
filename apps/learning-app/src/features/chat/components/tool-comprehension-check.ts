import type { ToolStep, TraceStepItem } from '../stores/chatStore'
import { toolResultOf } from './tool-result'

/** デスクトップ版の手元のバックエンドが持つ、理解度チェックを出すツール。結果は JSON の文字列で、status が asked ならチェックの ID を、refused なら断った理由を持つ */
export const COMPREHENSION_CHECK_TOOL = 'start_comprehension_check'

/** AI が出した理解度チェックの ID。問題を作っている途中や、出さなかったときは null */
export function comprehensionCheckIdOf(step: ToolStep): string | null {
  const result = toolResultOf(step)
  if (step.toolName !== COMPREHENSION_CHECK_TOOL || result?.status !== 'asked') return null
  return typeof result.check_id === 'string' ? result.check_id : null
}

/** 出さずに終わった理解度チェックか。問題を作り直すために断られることがあり、中の問題は出さないものなので、画面に出さない */
export function isWithheldCheck(step: TraceStepItem | ToolStep): boolean {
  return (
    'toolName' in step &&
    step.toolName === COMPREHENSION_CHECK_TOOL &&
    step.status !== 'running' &&
    comprehensionCheckIdOf(step) === null
  )
}
