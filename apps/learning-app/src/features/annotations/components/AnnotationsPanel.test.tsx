import { useState } from 'react'
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AnnotationsPanel, type AnnotationsPanelProps } from './AnnotationsPanel'
import type { AnnotationViewer, NoteSaveStatus, NoteView } from '../types'

const pdfViewer: AnnotationViewer = { kind: 'pdf', documentId: 'doc-ja', pageCount: 12 }

function note(overrides: Partial<NoteView> & Pick<NoteView, 'id'>): NoteView {
  return {
    body: `本文 ${overrides.id}`,
    page: { documentId: 'doc-ja', pageNumber: 1 },
    createdAt: '2026-11-01T00:00:00Z',
    saveStatus: 'idle',
    ...overrides,
  }
}

function renderPanel(props: Partial<AnnotationsPanelProps> = {}) {
  const handlers = {
    onSortOrderChange: vi.fn(),
    onCreateNote: vi.fn(() => 'created'),
    onNoteChange: vi.fn(),
    onNoteBlur: vi.fn(),
    onNoteDelete: vi.fn(),
    onPageJump: vi.fn(),
  }
  const panel = (panelProps: Partial<AnnotationsPanelProps>) => (
    <AnnotationsPanel
      viewer={pdfViewer}
      notes={[]}
      sortOrder="newest"
      {...handlers}
      {...panelProps}
    />
  )
  const { rerender } = render(panel(props))
  return {
    ...handlers,
    rerender: (next: Partial<AnnotationsPanelProps>) => rerender(panel(next)),
  }
}

const noteFields = () => screen.getAllByRole('textbox', { name: '付箋' })
const createButton = () => screen.getByRole('button', { name: '付箋を作成' })

/** 欄の aria-describedby の先頭が指す、読み上げられる状態の領域 */
function statusOf(field: HTMLElement) {
  const [statusId] = (field.getAttribute('aria-describedby') ?? '').split(' ')
  const status = document.getElementById(statusId)
  expect(screen.getAllByRole('status')).toContain(status)
  return status as HTMLElement
}

describe('AnnotationsPanel の一覧', () => {
  it('本文をそのまま書き換えられる入力欄として出す（編集ボタンを押さずに書ける）', async () => {
    const user = userEvent.setup()
    const { onNoteChange } = renderPanel({ notes: [note({ id: 'n1', body: 'あ' })] })

    await user.type(noteFields()[0], 'い')

    expect(onNoteChange).toHaveBeenLastCalledWith('n1', 'あい')
    expect(screen.queryByRole('button', { name: /編集|保存/ })).toBeNull()
  })

  it('記号・HTML 風の文字列・改行を、装飾せず書いたとおりの文字で出す', () => {
    const body = '# 見出し\n**太字** <b>文字</b> https://example.com'
    renderPanel({ notes: [note({ id: 'n1', body })] })

    expect(noteFields()[0]).toHaveValue(body)
    expect(document.querySelector('b, strong, h1, a')).toBeNull()
  })

  it('入力欄は本文の言語に応じた方向で出し（dir="auto"）、UI の言語では読み上げない（lang=""）', () => {
    renderPanel({ notes: [note({ id: 'n1' })] })

    expect(noteFields()[0]).toHaveAttribute('dir', 'auto')
    expect(noteFields()[0]).toHaveAttribute('lang', '')
  })

  it('Esc で欄から離れ、教材ページを閉じる Esc として扱わせない', async () => {
    const user = userEvent.setup()
    const { onNoteBlur } = renderPanel({ notes: [note({ id: 'n1' })] })
    const windowEsc = vi.fn()
    const listener = (e: KeyboardEvent) => windowEsc(e.defaultPrevented)
    window.addEventListener('keydown', listener)

    await user.click(noteFields()[0])
    await user.keyboard('{Escape}')
    window.removeEventListener('keydown', listener)

    expect(noteFields()[0]).not.toHaveFocus()
    expect(onNoteBlur).toHaveBeenCalledWith('n1')
    expect(windowEsc).toHaveBeenCalledWith(true)
  })

  it('ページ順ではページ番号の順に並べる', () => {
    renderPanel({
      sortOrder: 'page',
      notes: [
        note({ id: 'p9', body: 'p9', page: { documentId: 'doc-ja', pageNumber: 9 } }),
        note({ id: 'p2', body: 'p2', page: { documentId: 'doc-ja', pageNumber: 2 } }),
      ],
    })

    expect(noteFields().map((f) => (f as HTMLTextAreaElement).value)).toEqual(['p2', 'p9'])
  })

  it('メモがないときは空状態の案内を出し、付箋を作成するボタンは残す', () => {
    renderPanel({ notes: [] })

    expect(screen.getByText('この教材のメモはまだありません')).toBeInTheDocument()
    expect(createButton()).toBeInTheDocument()
  })
})

describe('AnnotationsPanel の読み込み', () => {
  it('読み込み中は空状態を出さず、読み込み中であることを出す', () => {
    renderPanel({ loading: true })

    expect(screen.getByText('読み込み中…')).toBeInTheDocument()
    expect(screen.queryByText('この教材のメモはまだありません')).toBeNull()
    expect(createButton()).toBeInTheDocument()
  })

  it('読み込めなかったときも、この画面で書いた付箋はカードとして出す', () => {
    renderPanel({ loadFailed: true, notes: [note({ id: 'n1', body: '読み込み失敗の後に書いた' })] })

    expect(
      screen.getByText('メモを読み込めませんでした。時間をおいて開き直してください')
    ).toBeInTheDocument()
    expect(noteFields()[0]).toHaveValue('読み込み失敗の後に書いた')
  })
})

describe('AnnotationsPanel の並び順', () => {
  it('PDF では並び順のプルダウンで新着順とページ順を選べ、今の並び順を示す', async () => {
    const user = userEvent.setup()
    const { onSortOrderChange } = renderPanel({ notes: [note({ id: 'n1' })] })
    const trigger = screen.getByRole('button', { name: '並び順: 新着順' })

    await user.click(trigger)
    expect(screen.getByRole('menuitemradio', { name: '新着順' })).toHaveAttribute(
      'aria-checked',
      'true'
    )
    await user.click(screen.getByRole('menuitemradio', { name: 'ページ順' }))

    expect(onSortOrderChange).toHaveBeenCalledWith('page')
  })

  it('PDF ではメモがまだなくても並び順のプルダウンを出す（最初の付箋で欄の位置が動かないように）', () => {
    renderPanel({ notes: [] })

    expect(screen.getByRole('button', { name: '並び順: 新着順' })).toBeInTheDocument()
  })

  it('Notebook では並び順のプルダウンを出さない', () => {
    renderPanel({ viewer: { kind: 'notebook' }, notes: [note({ id: 'n1', page: null })] })

    expect(screen.queryByRole('button', { name: /並び順/ })).toBeNull()
  })
})

describe('AnnotationsPanel のページ表示', () => {
  it('範囲内のページ表示はキーボードで押せ、そのページへの移動を求める', async () => {
    const user = userEvent.setup()
    const { onPageJump } = renderPanel({
      notes: [note({ id: 'n1', page: { documentId: 'doc-ja', pageNumber: 12 } })],
    })
    const chip = screen.getByRole('button', { name: 'p.12 へ移動' })

    chip.focus()
    await user.keyboard('{Enter}')

    expect(chip).toHaveTextContent('p.12')
    expect(onPageJump).toHaveBeenCalledWith(12)
  })

  it('範囲外のページは押せない表示で残し、ページ番号を丸めない', () => {
    renderPanel({ notes: [note({ id: 'n1', page: { documentId: 'doc-ja', pageNumber: 30 } })] })

    expect(screen.getByText('p.30（今の教材にはこのページがありません）')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /p\.\d+ へ移動/ })).toBeNull()
  })

  it('ページ参照のない付箋（Notebook）にはページ表示を出さない', () => {
    renderPanel({ viewer: { kind: 'notebook' }, notes: [note({ id: 'n1', page: null })] })

    expect(screen.queryByText(/^p\./)).toBeNull()
  })

  it('カードは本文が先で、その後にページ表示、最後に削除が続く（読み上げと Tab の順）', () => {
    renderPanel({ notes: [note({ id: 'n1', page: { documentId: 'doc-ja', pageNumber: 3 } })] })

    const body = noteFields()[0]
    const chip = screen.getByRole('button', { name: 'p.3 へ移動' })
    const deleteButton = screen.getByRole('button', { name: '付箋を削除' })

    expect(body.compareDocumentPosition(chip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(
      chip.compareDocumentPosition(deleteButton) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
  })

  it('総ページ数の読み込み中は、押せないページ番号だけを出す', () => {
    renderPanel({
      viewer: { kind: 'pdf', documentId: 'doc-ja', pageCount: null },
      notes: [note({ id: 'n1', page: { documentId: 'doc-ja', pageNumber: 3 } })],
    })

    expect(screen.getByText('p.3')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'p.3 へ移動' })).toBeNull()
  })
})

describe('AnnotationsPanel の削除', () => {
  it('削除は確認を挟み、確認したときだけ onNoteDelete を呼んで、フォーカスを付箋を作成するボタンへ移す', async () => {
    const user = userEvent.setup()
    const { onNoteDelete } = renderPanel({ notes: [note({ id: 'n1' })] })

    await user.click(screen.getByRole('button', { name: '付箋を削除' }))
    expect(onNoteDelete).not.toHaveBeenCalled()
    const dialog = screen.getByRole('dialog', { name: 'この付箋を削除しますか？' })
    await user.click(within(dialog).getByRole('button', { name: '削除' }))

    expect(onNoteDelete).toHaveBeenCalledWith('n1')
    expect(screen.queryByRole('dialog')).toBeNull()
    // 実アプリでは付箋は DELETE の応答の後に消える。一覧に残っているうちでも、消えるカードでなく作成ボタンへ移す
    expect(createButton()).toHaveFocus()
  })

  it.each([
    [
      '取り消す',
      (user: ReturnType<typeof userEvent.setup>) =>
        user.click(screen.getByRole('button', { name: 'キャンセル' })),
    ],
    ['Esc で閉じる', (user: ReturnType<typeof userEvent.setup>) => user.keyboard('{Escape}')],
  ])('確認を%sと付箋を削除せず、フォーカスを削除ボタンへ戻す', async (_, close) => {
    const user = userEvent.setup()
    const { onNoteDelete } = renderPanel({ notes: [note({ id: 'n1' })] })
    const deleteButton = screen.getByRole('button', { name: '付箋を削除' })

    await user.click(deleteButton)
    await close(user)

    expect(onNoteDelete).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(deleteButton).toHaveFocus()
  })

  it('削除ボタンはキーボードで押せる', async () => {
    const user = userEvent.setup()
    renderPanel({ notes: [note({ id: 'n1' })] })

    screen.getByRole('button', { name: '付箋を削除' }).focus()
    await user.keyboard('{Enter}')

    expect(screen.getByRole('dialog', { name: 'この付箋を削除しますか？' })).toBeInTheDocument()
  })
})

describe('AnnotationsPanel の保存の状態', () => {
  it.each<[NoteSaveStatus, string]>([
    ['unreachable', '保存できていません。保存できるようになると自動で保存します'],
    ['deleted', 'この付箋は削除されたため、保存できません'],
    ['cannot_create', 'この教材を閲覧できなくなったため、新しい付箋を作れません'],
    ['forbidden', '付箋を保存する権限がありません'],
    ['invalid', '内容が正しくないため、保存できません'],
    ['limit_reached', 'メモの上限に達しました'],
  ])('%s のときは読み上げられる状態として「%s」を出す', (saveStatus, message) => {
    renderPanel({ notes: [note({ id: 'n1', saveStatus })] })

    expect(statusOf(noteFields()[0])).toHaveTextContent(message)
  })
})

describe('AnnotationsPanel の本文の上限', () => {
  it('10000 字を超えると、超えたことと超過した字数を出し、本文は切り捨てない', () => {
    const body = 'あ'.repeat(10003)
    renderPanel({ notes: [note({ id: 'n1', body })] })

    expect(statusOf(noteFields()[0])).toHaveTextContent('10000字を超えているため保存できません')
    expect(screen.getByText('（3字超過）')).toBeInTheDocument()
    expect(noteFields()[0]).toHaveAccessibleDescription(/3字超過/)
    expect(noteFields()[0]).toHaveValue(body)
    expect(noteFields()[0]).toHaveAttribute('aria-invalid', 'true')
  })

  it('ちょうど 10000 字なら超過として扱わない', () => {
    renderPanel({ notes: [note({ id: 'n1', body: 'あ'.repeat(10000) })] })

    expect(statusOf(noteFields()[0])).toBeEmptyDOMElement()
    expect(noteFields()[0]).not.toHaveAttribute('aria-invalid', 'true')
  })

  it('超えている間に字数が変わっても、読み上げる状態の文は変えない（1 字ごとに読み上げさせない）', () => {
    const { rerender } = renderPanel({ notes: [note({ id: 'n1', body: 'あ'.repeat(10003) })] })
    const before = statusOf(noteFields()[0]).textContent

    rerender({ notes: [note({ id: 'n1', body: 'あ'.repeat(10004) })] })

    expect(statusOf(noteFields()[0]).textContent).toBe(before)
    expect(screen.getByText('（4字超過）')).toBeInTheDocument()
  })

  it('字数はコードポイントで数え、サロゲートペアの絵文字を含む 10000 字は超過にしない', () => {
    renderPanel({ notes: [note({ id: 'n1', body: `${'あ'.repeat(9999)}😀` })] })

    expect(statusOf(noteFields()[0])).toBeEmptyDOMElement()
  })

  it('超過は保存の失敗より優先して出す（超えている間は保存しないため）', () => {
    renderPanel({
      notes: [note({ id: 'n1', body: 'あ'.repeat(10001), saveStatus: 'unreachable' })],
    })

    expect(statusOf(noteFields()[0])).toHaveTextContent('10000字を超えているため保存できません')
    expect(statusOf(noteFields()[0])).not.toHaveTextContent('保存できていません')
  })
})

describe('AnnotationsPanel の付箋の作成', () => {
  /** 呼び出し側の代わりに、作成を求められたら空の付箋を一覧へ足す */
  function CreateHarness({
    onCreateNote,
    loading = false,
  }: {
    onCreateNote: () => void
    loading?: boolean
  }) {
    const [notes, setNotes] = useState(loading ? [] : [note({ id: 'n1', body: '前の付箋' })])
    return (
      <AnnotationsPanel
        viewer={pdfViewer}
        notes={notes}
        sortOrder="newest"
        onSortOrderChange={() => {}}
        onCreateNote={() => {
          onCreateNote()
          setNotes((prev) => [
            ...prev,
            note({
              id: 'created',
              body: '',
              page: { documentId: 'doc-ja', pageNumber: 3 },
              createdAt: '2026-11-02T00:00:00Z',
            }),
          ])
          return 'created'
        }}
        onNoteChange={() => {}}
        onNoteBlur={() => {}}
        onNoteDelete={() => {}}
        onPageJump={() => {}}
        loading={loading}
      />
    )
  }

  it('付箋を作成を押すと、ページ表示と削除のある普通の付箋のカードがその場に増え、すぐ書ける', async () => {
    const user = userEvent.setup()
    const onCreateNote = vi.fn()
    render(<CreateHarness onCreateNote={onCreateNote} />)

    await user.click(createButton())

    expect(onCreateNote).toHaveBeenCalledTimes(1)
    expect(noteFields()).toHaveLength(2)
    expect(noteFields()[0]).toHaveValue('')
    expect(noteFields()[0]).toHaveFocus()
    expect(screen.getByRole('button', { name: 'p.3 へ移動' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: '付箋を削除' })).toHaveLength(2)
    expect(createButton()).toBeInTheDocument()
  })

  it('一覧の読み込み中でも、付箋を作成を押すと空のカードが増えてすぐ書ける', async () => {
    const user = userEvent.setup()
    const onCreateNote = vi.fn()
    const { rerender } = render(<CreateHarness onCreateNote={onCreateNote} loading />)

    await user.click(createButton())

    const field = screen.getByRole('textbox', { name: '付箋' })
    expect(field).toHaveValue('')
    expect(field).toHaveFocus()
    expect(screen.getByText('読み込み中…')).toBeInTheDocument()

    rerender(<CreateHarness onCreateNote={onCreateNote} />)

    expect(field).toHaveFocus()
    expect(screen.queryByText('読み込み中…')).toBeNull()
  })
})

describe('AnnotationsPanel の空の付箋から離れる操作', () => {
  it('別のタブやアプリへ切り替えただけでは、空の付箋を離れた扱いにしない', () => {
    const { onNoteBlur } = renderPanel({ notes: [note({ id: 'n1', body: '' })] })
    const [field] = noteFields()
    field.focus()

    // ウィンドウがフォーカスを失うと、欄が activeElement のまま blur が来る
    fireEvent.blur(field)
    expect(onNoteBlur).not.toHaveBeenCalled()

    field.blur()
    expect(onNoteBlur).toHaveBeenCalledExactlyOnceWith('n1')
  })

  it('別のタブへ切り替えたとき、書いた内容のある付箋はすぐ保存できるよう知らせる', () => {
    const { onNoteBlur } = renderPanel({ notes: [note({ id: 'n1', body: 'あ' })] })
    const [field] = noteFields()
    field.focus()

    fireEvent.blur(field)

    expect(onNoteBlur).toHaveBeenCalledExactlyOnceWith('n1')
  })

  it('ほかの付箋のボタンを押して離れるときは、クリックが届いてから空の付箋を離れた扱いにする', async () => {
    const user = userEvent.setup()
    const { onNoteBlur } = renderPanel({
      notes: [
        note({ id: 'empty', body: '', createdAt: '2026-11-02T00:00:00Z' }),
        note({ id: 'n1', body: 'あ' }),
      ],
    })
    await user.click(noteFields()[0])
    const deleteButton = screen.getAllByRole('button', { name: '付箋を削除' })[1]

    await user.pointer({ keys: '[MouseLeft>]', target: deleteButton })
    expect(onNoteBlur).not.toHaveBeenCalled()
    await user.pointer({ keys: '[/MouseLeft]', target: deleteButton })

    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    await waitFor(() => expect(onNoteBlur).toHaveBeenCalledExactlyOnceWith('empty'))
  })

  it('書いている空の付箋のゴミ箱を押すと、確認を出さずに離れた扱いにする', async () => {
    const user = userEvent.setup()
    const { onNoteBlur } = renderPanel({ notes: [note({ id: 'empty', body: '' })] })
    await user.click(noteFields()[0])

    await user.click(screen.getByRole('button', { name: '付箋を削除' }))

    await waitFor(() => expect(onNoteBlur).toHaveBeenCalledExactlyOnceWith('empty'))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('右クリックで離れるときは mouseup が届かないので、待たずに離れた扱いにする', () => {
    const { onNoteBlur } = renderPanel({ notes: [note({ id: 'empty', body: '' })] })
    const [field] = noteFields()
    field.focus()

    fireEvent.mouseDown(document.body, { button: 2 })
    act(() => field.blur())

    expect(onNoteBlur).toHaveBeenCalledExactlyOnceWith('empty')
  })

  it.each(['contextmenu', 'dragend'])(
    '押したまま mouseup の代わりに %s が届いても、離れた扱いにする',
    async (type) => {
      const { onNoteBlur } = renderPanel({ notes: [note({ id: 'empty', body: '' })] })
      const [field] = noteFields()
      field.focus()

      fireEvent.mouseDown(document.body)
      act(() => field.blur())
      fireEvent(document.body, new Event(type, { bubbles: true }))
      await waitFor(() => expect(onNoteBlur).toHaveBeenCalledExactlyOnceWith('empty'))

      field.focus()
      act(() => field.blur())
      expect(onNoteBlur).toHaveBeenCalledTimes(2)
    }
  )

  it('離れた扱いにする前に欄へ戻ったら、続きを書けるよう離れた扱いにしない', async () => {
    const { onNoteBlur } = renderPanel({ notes: [note({ id: 'empty', body: '' })] })
    const [field] = noteFields()
    field.focus()

    fireEvent.mouseDown(document.body)
    act(() => field.blur())
    field.focus()
    fireEvent.mouseUp(document.body)
    await new Promise((resolve) => setTimeout(resolve, 20))

    expect(onNoteBlur).not.toHaveBeenCalled()
  })
})
