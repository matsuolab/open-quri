import { AppWindow, FileText, Presentation, type LucideIcon } from 'lucide-react'
import type { components } from '@quri/contracts/desktop-types'
import type { Platform } from './platform'

export type ArtifactKind = components['schemas']['ArtifactKind']

/** AI が作る教材の種類ごとの、アイコンと、欄に開く・書き換えを知らせる Platform の操作 */
export const ARTIFACT_KINDS = {
  slides: { icon: Presentation, open: 'openSlideArtifact', changed: 'slideArtifactChanged' },
  html: { icon: AppWindow, open: 'openHtmlArtifact', changed: 'htmlArtifactChanged' },
  markdown: { icon: FileText, open: 'openMarkdownArtifact', changed: 'markdownArtifactChanged' },
} as const satisfies Record<
  ArtifactKind,
  { icon: LucideIcon; open: keyof Platform; changed: keyof Platform }
>
