import type { ArtifactKind } from '@/lib/artifact-kinds'
import type { ToolStep } from '../stores/chatStore'
import { toolResultOf } from './tool-result'

type ToolKind = 'write' | 'edit' | 'restore'
type ArtifactTool = Readonly<{ artifact: ArtifactKind; kind: ToolKind }>

/** デスクトップ版の手元のバックエンドが持つ、教材を書くツール。結果は JSON の文字列で、status が saved なら教材の ID を、refused なら断った理由を持つ */
const ARTIFACT_TOOLS: Readonly<Record<string, ArtifactTool>> = {
  write_slide_artifact: { artifact: 'slides', kind: 'write' },
  rewrite_slide_artifact: { artifact: 'slides', kind: 'edit' },
  edit_slide_artifact: { artifact: 'slides', kind: 'edit' },
  insert_slides: { artifact: 'slides', kind: 'edit' },
  delete_slides: { artifact: 'slides', kind: 'edit' },
  restore_slide_artifact_checkpoint: { artifact: 'slides', kind: 'restore' },
  write_html_artifact: { artifact: 'html', kind: 'write' },
  rewrite_html_artifact: { artifact: 'html', kind: 'edit' },
  edit_html_artifact: { artifact: 'html', kind: 'edit' },
  restore_html_artifact_checkpoint: { artifact: 'html', kind: 'restore' },
  write_markdown_artifact: { artifact: 'markdown', kind: 'write' },
  rewrite_markdown_artifact: { artifact: 'markdown', kind: 'edit' },
  edit_markdown_artifact: { artifact: 'markdown', kind: 'edit' },
  restore_markdown_artifact_checkpoint: { artifact: 'markdown', kind: 'restore' },
}

export function artifactToolOf(toolName: string): ArtifactTool | null {
  return Object.hasOwn(ARTIFACT_TOOLS, toolName) ? ARTIFACT_TOOLS[toolName] : null
}

/** 教材のツールが書き終えた教材。書いている途中や、変更しなかったとき（status が saved でない）は null */
export function writtenArtifactOf(step: ToolStep): { artifact: ArtifactKind; id: string } | null {
  const tool = artifactToolOf(step.toolName)
  const result = toolResultOf(step)
  if (tool === null || result?.status !== 'saved') return null
  const id = result.artifact_id
  return typeof id === 'string' ? { artifact: tool.artifact, id } : null
}
