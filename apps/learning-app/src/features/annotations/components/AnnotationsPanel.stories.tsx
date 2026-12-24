import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { AnnotationsPanel } from './AnnotationsPanel'
import type { AnnotationViewer, NoteSaveStatus, NoteView } from '../types'

const PDF_VIEWER: AnnotationViewer = { kind: 'pdf', documentId: 'doc-ja', pageCount: 12 }

function sampleNote(
  id: string,
  body: string,
  pageNumber: number | null,
  createdAt: string,
  saveStatus: NoteSaveStatus = 'idle'
): NoteView {
  return {
    id,
    body,
    page: pageNumber == null ? null : { documentId: 'doc-ja', pageNumber },
    createdAt,
    saveStatus,
  }
}

const SAMPLE_NOTES: NoteView[] = [
  sampleNote(
    'n-attention',
    'Attention のスコアは Q と K の内積。\n√d_k で割るのは、次元が大きいと内積の分散が大きくなりすぎるため。',
    12,
    '2026-11-26T09:00:00Z'
  ),
  sampleNote(
    'n-position',
    '位置エンコーディングは埋め込みに足し算される（連結ではない）。',
    8,
    '2026-11-25T09:00:00Z'
  ),
  sampleNote('n-exam', 'この章は試験に出そう。あとで読み返す。', 3, '2026-11-24T09:00:00Z'),
]

/** 教材閲覧ページのサイドバーの「メモ」タブ。どの付箋も本文をクリックすればそのまま書け、一番上の「付箋を作成」でカードを足す */
const meta = {
  title: 'Components/annotations/AnnotationsPanel',
  component: AnnotationsPanel,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    // 教材閲覧ページの右のサイドバーと同じ幅で見せる（上端のタブは Screens/MaterialScreen）
    (Story) => (
      <div className="flex h-dvh justify-end bg-background">
        <div className="flex w-full flex-col border-border lg:w-90 lg:border-s">
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    viewer: PDF_VIEWER,
    notes: SAMPLE_NOTES,
    sortOrder: 'newest',
    onSortOrderChange: fn(),
    onCreateNote: fn(() => 'n-created'),
    onNoteChange: fn(),
    onNoteBlur: fn(),
    onNoteDelete: fn(),
    onPageJump: fn(),
  },
} satisfies Meta<typeof AnnotationsPanel>

export default meta
type Story = StoryObj<typeof meta>

/** PDF の教材のメモの一覧（既定の新着順）。「p.12」などのページ表示を押すと、ビューアがそのページへ移動する */
export const Default: Story = {}

/** ページ順ではページ番号の順に並び、ページのない付箋や別の言語のドキュメントで書いた付箋は末尾に並ぶ */
export const PageOrder: Story = {
  args: {
    sortOrder: 'page',
    notes: [
      ...SAMPLE_NOTES,
      {
        id: 'n-en',
        body: 'English version: the scaling factor keeps the softmax from saturating.',
        page: { documentId: 'doc-en', pageNumber: 5 },
        createdAt: '2026-11-23T09:00:00Z',
        saveStatus: 'idle',
      },
      sampleNote('n-nopage', 'ページを決めずに書いた付箋。', null, '2026-11-22T09:00:00Z'),
    ],
  },
}

/** まだメモがない教材。付箋を作成するボタンの下に、書き始めを促す案内が出る */
export const Empty: Story = {
  args: { notes: [] },
}

/** 教材を開いた直後でメモを読み込んでいる間。空状態を出さず、メモがないと誤解させない */
export const Loading: Story = {
  args: { notes: [], loading: true },
}

/** メモを読み込めなかったとき。空状態を出さず、メモが消えたと誤解させない（付箋の作成は使える） */
export const LoadFailed: Story = {
  args: { notes: [], loadFailed: true },
}

/** 保存できなかったときの理由。通信やサーバーの不調は自動で送り直し、それ以外（件数の上限に達した教材での作成を含む）は理由を出して入力を残す（コピーできる） */
export const SaveFailures: Story = {
  args: {
    notes: [
      sampleNote(
        'f-limit-reached',
        '上限に達した教材で書いた新しい付箋',
        2,
        '2026-11-28T09:00:00Z',
        'limit_reached'
      ),
      sampleNote(
        'f-cannot-create',
        '非公開になった教材で書いた新しい付箋',
        10,
        '2026-11-27T09:00:00Z',
        'cannot_create'
      ),
      sampleNote(
        'f-unreachable',
        '電波が切れている間に書いた内容',
        9,
        '2026-11-26T09:00:00Z',
        'unreachable'
      ),
      sampleNote(
        'f-deleted',
        '別のタブで消した付箋に書き足した内容',
        7,
        '2026-11-25T09:00:00Z',
        'deleted'
      ),
      sampleNote(
        'f-forbidden',
        'どのコースにも所属しなくなった後に書いた内容',
        5,
        '2026-11-24T09:00:00Z',
        'forbidden'
      ),
      sampleNote(
        'f-invalid',
        'サーバーが受け付けなかった内容',
        4,
        '2026-11-23T09:00:00Z',
        'invalid'
      ),
    ],
  },
}

/** 本文は 10000 字まで。超えると超過した字数が出て、超えている間は保存しない（本文は切り捨てない） */
export const TooLong: Story = {
  args: {
    notes: [
      sampleNote(
        'n-long',
        '講義の書き起こしを貼り付けた長い付箋。'.repeat(527),
        6,
        '2026-11-26T09:00:00Z'
      ),
    ],
  },
  play: async ({ canvasElement }) => {
    const message = within(canvasElement).getByText(/10000字を超えているため保存できません/)
    message.scrollIntoView({ block: 'center' })
    await expect(message).toBeVisible()
  },
}

/** 本文は装飾のないプレーンな文字。記号・HTML のような文字列・URL も、改行も、書いたとおりに出る */
export const PlainText: Story = {
  args: {
    notes: [
      sampleNote(
        'n-plain',
        '# 見出しにはならない\n**太字** にもならない\n- 箇条書き\n<b>文字</b>\nhttps://example.com',
        2,
        '2026-11-26T09:00:00Z'
      ),
    ],
  },
}

/** 記録したページが今の PDF にない（差し替えでページが減った等）付箋は、ページ番号を丸めず押せない表示で残す */
export const OutOfRangePage: Story = {
  args: {
    notes: [
      sampleNote('n-p30', '差し替え前の 30 ページ目に書いた付箋。', 30, '2026-11-26T09:00:00Z'),
      ...SAMPLE_NOTES,
    ],
  },
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText('p.30（今の教材にはこのページがありません）')
    const card = label.closest('li') as HTMLElement
    const [labelBox, bodyBox, deleteBox, cardBox] = [
      label,
      within(card).getByRole('textbox', { name: '付箋' }),
      within(card).getByRole('button', { name: '付箋を削除' }),
      card,
    ].map((element) => element.getBoundingClientRect())
    // 本文の下の行で、長いページ表示が折り返しても削除と重ならず、カードからはみ出さない
    await expect(labelBox.top).toBeGreaterThanOrEqual(bodyBox.bottom)
    await expect(deleteBox.top).toBeGreaterThanOrEqual(bodyBox.bottom)
    await expect(labelBox.right).toBeLessThanOrEqual(deleteBox.left)
    await expect(deleteBox.right).toBeLessThanOrEqual(cardBox.right)
  },
}

/** ページ表示を押すと、そのページへの移動を求める。入力欄の強調は本文の欄にいるときだけで、チップや削除を押しただけでは出ない */
export const PageJump: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const chip = canvas.getByRole('button', { name: 'p.12 へ移動' })
    const card = chip.closest('li')?.firstElementChild as HTMLElement
    const idleBorder = getComputedStyle(card).borderColor
    await userEvent.click(chip)
    await expect(args.onPageJump).toHaveBeenCalledWith(12)
    await expect(getComputedStyle(card).borderColor).toBe(idleBorder)
    await userEvent.click(within(card).getByRole('textbox', { name: '付箋' }))
    await expect(getComputedStyle(card).borderColor).not.toBe(idleBorder)
  },
}

/** Notebook の教材。ページがないので、ページ表示も並び順のプルダウンも出ない（新着順） */
export const Notebook: Story = {
  args: {
    viewer: { kind: 'notebook' },
    notes: [
      sampleNote('nb-2', '学習率を 0.001 に下げたら収束した。', null, '2026-11-26T09:00:00Z'),
      sampleNote(
        'nb-1',
        '前処理 → 学習 → 評価の順。あとで写経する。',
        null,
        '2026-11-25T09:00:00Z'
      ),
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const bodyBox = canvas.getAllByRole('textbox', { name: '付箋' })[0].getBoundingClientRect()
    const deleteBox = canvas
      .getAllByRole('button', { name: '付箋を削除' })[0]
      .getBoundingClientRect()
    await expect(deleteBox.top).toBeGreaterThanOrEqual(bodyBox.bottom)
    await expect(deleteBox.left).toBeGreaterThan(bodyBox.left + bodyBox.width / 2)
  },
}

/** 本文は行ごとに、書いた言語の方向で出る（アラビア語の段落は右から左、日本語の段落は左から右） */
export const MixedDirection: Story = {
  args: {
    notes: [
      sampleNote(
        'n-rtl',
        'يحسب الانتباه التشابه بين الاستعلام والمفتاح.\n\nクエリとキーの類似度を計算する。',
        4,
        '2026-11-26T09:00:00Z'
      ),
    ],
  },
}

/** 削除は確認を挟む。「削除」を選んだときだけ付箋が消え、「キャンセル」なら残る */
export const DeleteConfirm: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getAllByRole('button', { name: '付箋を削除' })[0])
    // Dialog は body 直下に portal されるため body から探す
    const body = within(canvasElement.ownerDocument.body)
    await expect(
      await body.findByRole('dialog', { name: 'この付箋を削除しますか？' })
    ).toBeVisible()
  },
}
