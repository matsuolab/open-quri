import type { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, within } from 'storybook/test'
import type { components } from '@quri/contracts/desktop-types'
import { useHtmlArtifactPanelStore } from '@/features/html-artifacts'
import { useMarkdownArtifactPanelStore } from '@/features/markdown-artifacts'
import { SidebarContent } from '@/features/navigation'
import { useSlideArtifactPanelStore } from '@/features/slide-artifacts'
import { $desktopApi } from '@/lib/desktop-api'
import { DesktopLayout } from '@/shells/desktop/components/DesktopLayout'
import { useDesktopAside } from '@/shells/desktop/useDesktopAside'
import { mockSidebarProps } from '@/stories/fixtures/mock-sidebar-data'
import { ProjectScreen, type ProjectArtifact } from './project-screen'

const projects = {
  items: [
    { id: 'project-1', title: '短歌の生成' },
    { id: 'project-2', title: '売上の予測' },
  ],
  activeId: 'project-1',
  onClick: fn(),
}

const history = {
  current_checkpoint: 1,
  checkpoints: [{ checkpoint: 1, created_at: '2026-12-28T09:00:00Z' }],
}

const artifacts: components['schemas']['Artifact'][] = [
  {
    ...history,
    id: 'artifact-1',
    kind: 'slides',
    title: '言語モデルのしくみ',
    markdown:
      '## 言語モデルは、次の言葉を予測する\n\n短歌の続きも、同じしくみで作る。\n\n---\n\n## 学習データで、予測が変わる\n\n自分の短歌を学ばせると、自分らしい言葉が選ばれやすくなる。',
  },
  {
    ...history,
    id: 'artifact-2',
    kind: 'html',
    title: '短歌の音数を数えてみる',
    html: '<!doctype html><html lang="ja"><body style="font-family:sans-serif;margin:16px"><h1>何音でしょう？</h1><p>「はるのうみ」</p><button onclick="this.textContent=\'5 音です\'">答えを見る</button></body></html>',
  },
  {
    ...history,
    id: 'artifact-3',
    kind: 'markdown',
    title: '自分の短歌を学習データにまとめる手順',
    markdown:
      '# 学習データにまとめる手順\n\n1. 短歌を 1 行に 1 首ずつ書く\n2. 読みがなをそろえる\n3. **確かめ用**に 1 割を分けておく',
  },
]

const PANELS = {
  slides: useSlideArtifactPanelStore,
  html: useHtmlArtifactPanelStore,
  markdown: useMarkdownArtifactPanelStore,
}

function closePanels() {
  for (const panel of Object.values(PANELS)) panel.getState().close()
}

function openPanel({ kind, id }: ProjectArtifact) {
  closePanels()
  PANELS[kind].getState().openArtifact(id)
}

// 欄は手元のバックエンドから教材を読むので、読み終えた状態にしておく
const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } })
for (const artifact of artifacts) {
  const { queryKey } = $desktopApi.queryOptions('get', '/v1/artifacts/{artifact_id}', {
    params: { path: { artifact_id: artifact.id } },
  })
  queryClient.setQueryData(queryKey, artifact)
}

function DesktopWindow({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <DesktopLayout
      title="短歌の生成"
      sidebarOpen
      onToggleSidebar={fn()}
      onBack={fn()}
      onForward={fn()}
      sidebar={<SidebarContent {...mockSidebarProps} projects={projects} />}
      aside={useDesktopAside()}
    >
      {children}
    </DesktopLayout>
  )
}

const meta = {
  title: 'Screens/ProjectScreen',
  component: ProjectScreen,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    title: '短歌の生成',
    goal: '自分の短歌を学習させて、短歌を 10 首作る',
    description: '## 学習の背景\n\n- 線形代数は履修済み\n- 研究室配属まであと 1 か月',
    artifacts,
    chats: [
      { id: 'chat-1', title: '学習データの集め方を知りたい' },
      { id: 'chat-2', title: '短歌の生成に取り組みたい' },
    ],
    onSubmit: fn(),
    onArtifactClick: fn(openPanel),
    onChatClick: fn(),
  },
  beforeEach: () => closePanels,
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <DesktopWindow>
          <Story />
        </DesktopWindow>
      </QueryClientProvider>
    ),
  ],
} satisfies Meta<typeof ProjectScreen>

export default meta
type Story = StoryObj<typeof meta>

/** プロジェクトの内容を確かめて、続きのチャットを選ぶか、新しいチャットを始める。教材を選ぶと、右の欄に開く */
export const Default: Story = {}

/** 教材を右の欄に開いたとき。画面が狭くなるので、教材のカードを 1 列に並べる */
export const ArtifactOpen: Story = {
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvas, userEvent }) => {
    const cards = artifacts.map(({ title }) =>
      canvas.getByRole('button', { name: new RegExp(title) })
    )
    await userEvent.click(cards[0])

    const aside = await canvas.findByRole('complementary', { name: '右の欄' })
    await expect(
      await within(aside).findByRole('heading', { name: '言語モデルは、次の言葉を予測する' })
    ).toBeVisible()
    const lefts = cards.map((card) => card.getBoundingClientRect().left)
    await expect(new Set(lefts).size).toBe(1)
  },
}

/** タイトルだけを決めて始めたプロジェクト。ゴールの決め方を示し、まだない教材の見出しは出さない */
export const TitleOnly: Story = { args: { goal: null, description: null, artifacts: [] } }

/** 新しいチャットを始められなかったとき。書いた質問を残し、もう一度送れるようにする */
export const StartFailed: Story = {
  args: { startError: 'failed', unsentMessage: '短歌の作り方の教材を作って' },
}
