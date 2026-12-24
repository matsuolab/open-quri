import type { ToolStep, TraceStepItem } from '../stores/chatStore'
import { toolResultOf } from './tool-result'

type ProjectToolKind = 'create' | 'update'

/** デスクトップ版の手元のバックエンドが持つ、プロジェクトを書くツール。結果は JSON の文字列で、status が saved ならプロジェクトの ID を、refused なら断った理由を持つ */
const PROJECT_TOOLS: Readonly<Record<string, ProjectToolKind>> = {
  create_project: 'create',
  update_project: 'update',
}

export function projectToolOf(toolName: string): ProjectToolKind | null {
  return Object.hasOwn(PROJECT_TOOLS, toolName) ? PROJECT_TOOLS[toolName] : null
}

/** プロジェクトのツールが作った・変えたプロジェクトの ID。書いている途中や、変更しなかったとき（status が saved でない）は null */
export function savedProjectIdOf(step: ToolStep): string | null {
  const result = toolResultOf(step)
  if (projectToolOf(step.toolName) === null || result?.status !== 'saved') return null
  return typeof result.project_id === 'string' ? result.project_id : null
}

/** やり直して保存できたプロジェクトのツールの、断られたほうの呼び出しを除く。残すと、保存できたのに失敗したように読めるため */
export function withoutRetriedProjectSteps<T extends TraceStepItem | ToolStep>(
  steps: readonly T[]
): T[] {
  const saved = steps.map((step) => 'toolName' in step && savedProjectIdOf(step) !== null)
  const lastSaved = saved.lastIndexOf(true)
  return steps.filter(
    (step, i) =>
      i >= lastSaved || !('toolName' in step) || projectToolOf(step.toolName) === null || saved[i]
  )
}
