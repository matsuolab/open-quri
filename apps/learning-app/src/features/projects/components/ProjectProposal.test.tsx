import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PlatformProvider } from '@/lib/platform'
import { useProposalDraftStore } from '../stores/proposalDraftStore'
import { ProjectProposal } from './ProjectProposal'

const mockGet = vi.fn()
const mockPost = vi.fn()

vi.mock('@/lib/desktop-api', async () => {
  const { default: createQueryClient } = await import('openapi-react-query')
  return {
    $desktopApi: createQueryClient({
      GET: (...args: unknown[]) => mockGet(...args),
      POST: (...args: unknown[]) => mockPost(...args),
    } as never),
  }
})

const PROPOSAL_ID = '77777777-7777-7777-7777-777777777777'
const PROJECT_ID = '55555555-5555-5555-5555-555555555555'
const content = { id: PROPOSAL_ID, theme: '短歌の生成', goal: '短歌を10首作る' }
const accepted = { ...content, status: 'accepted', project_id: PROJECT_ID }

const respond = (data: unknown) => ({ data, response: new Response(null, { status: 200 }) })
const field = (name: string) => screen.getByRole('textbox', { name })
const button = (name: string) => screen.findByRole('button', { name })

/** 手元のバックエンドと同じく、返事をした後の読み出しも変わる */
function serve(proposal: object) {
  mockGet.mockResolvedValue(respond(proposal))
}

function renderProposal() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const openProject = vi.fn()
  const invalidate = vi.spyOn(queryClient, 'invalidateQueries')
  const card = (key: string) => (
    <QueryClientProvider client={queryClient}>
      <PlatformProvider value={{ openProject }}>
        <ProjectProposal key={key} proposalId={PROPOSAL_ID} />
      </PlatformProvider>
    </QueryClientProvider>
  )
  const { rerender } = render(card('first'))
  return { openProject, invalidate, remount: () => rerender(card('second')) }
}

describe('ProjectProposal', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useProposalDraftStore.setState({ drafts: {} })
  })

  it('テーマと目標を見せ、「作る」を押すと作って、そのプロジェクトを開ける', async () => {
    serve({ ...content, status: 'open' })
    mockPost.mockImplementation(async () => {
      serve(accepted)
      return respond(accepted)
    })
    const { openProject, invalidate } = renderProposal()

    expect(await screen.findByText('プロジェクトを作りますか？')).toBeInTheDocument()
    expect(field('テーマ')).toHaveValue('短歌の生成')
    expect(field('目標')).toHaveValue('短歌を10首作る')
    expect(mockPost).not.toHaveBeenCalled()

    await userEvent.click(await button('作る'))

    expect(await screen.findByText('プロジェクトを作りました')).toBeInTheDocument()
    expect(mockPost).toHaveBeenCalledExactlyOnceWith(
      '/v1/project-proposals/{proposal_id}/accept',
      expect.objectContaining({
        params: { path: { proposal_id: PROPOSAL_ID } },
        body: { theme: '短歌の生成', goal: '短歌を10首作る' },
      })
    )
    expect(screen.queryByRole('button', { name: '作る' })).not.toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    // サイドバーの一覧にも出す
    expect(invalidate).toHaveBeenCalled()
    await userEvent.click(await button('プロジェクトを開く'))
    expect(openProject).toHaveBeenCalledWith(PROJECT_ID)
  })

  it('見送ったことを出し、後からでも作れるようにする', async () => {
    const dismissed = { ...content, status: 'dismissed' }
    serve({ ...content, status: 'open' })
    mockPost.mockImplementation(async () => {
      serve(dismissed)
      return respond(dismissed)
    })
    renderProposal()

    await userEvent.click(await button('見送る'))

    expect(await screen.findByText('プロジェクトを作るのを見送りました')).toBeInTheDocument()
    expect(mockPost).toHaveBeenCalledExactlyOnceWith(
      '/v1/project-proposals/{proposal_id}/dismiss',
      expect.anything()
    )
    expect(await button('作る')).toBeEnabled()
    expect(screen.queryByRole('button', { name: '見送る' })).not.toBeInTheDocument()
  })

  it('別の提案からプロジェクトを作っていたら、返事のボタンを出さない', async () => {
    serve({ ...content, status: 'closed' })
    renderProposal()

    expect(await screen.findByText('別の提案からプロジェクトを作りました')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('書き換えた内容で作り、作った後はその内容を見せる', async () => {
    serve({ ...content, status: 'open' })
    mockPost.mockImplementation(async (_path, { body }) => {
      serve({ ...accepted, ...body })
      return respond({ ...accepted, ...body })
    })
    renderProposal()
    await button('作る')

    await userEvent.clear(field('テーマ'))
    await userEvent.type(field('テーマ'), ' 俳句の生成 ')
    await userEvent.clear(field('目標'))
    await userEvent.click(await button('作る'))

    expect(await screen.findByText('プロジェクトを作りました')).toBeInTheDocument()
    expect(mockPost).toHaveBeenCalledExactlyOnceWith(
      expect.any(String),
      expect.objectContaining({ body: { theme: '俳句の生成', goal: null } })
    )
    expect(screen.getByText('俳句の生成')).toBeInTheDocument()
    expect(screen.queryByText('目標')).not.toBeInTheDocument()
  })

  it('目標が決まっていない提案にも、目標を書き足せる', async () => {
    serve({ ...content, goal: null, status: 'open' })
    mockPost.mockResolvedValue(respond(accepted))
    renderProposal()
    await button('作る')

    await userEvent.type(field('目標'), '5句作る')
    await userEvent.click(await button('作る'))

    expect(mockPost).toHaveBeenCalledExactlyOnceWith(
      expect.any(String),
      expect.objectContaining({ body: { theme: '短歌の生成', goal: '5句作る' } })
    )
  })

  it.each([
    ['テーマ', '　 ', 'テーマを入力してください。'],
    ['テーマ', 'あ'.repeat(101), 'テーマは100文字までです。'],
    ['目標', 'あ'.repeat(501), '目標は500文字までです。'],
  ])('%sが使えない内容なら、理由を見せて作れないようにする', async (name, text, reason) => {
    serve({ ...content, status: 'open' })
    renderProposal()
    await button('作る')

    fireEvent.change(field(name), { target: { value: text } })

    expect(field(name)).toHaveAccessibleDescription(reason)
    expect(field(name)).toBeInvalid()
    expect(await button('作る')).toBeDisabled()
    expect(await button('見送る')).toBeEnabled()
  })

  it('100文字のテーマと500文字の目標なら作れる', async () => {
    serve({ ...content, status: 'open' })
    renderProposal()
    await button('作る')

    // 絵文字も1文字と数える
    fireEvent.change(field('テーマ'), { target: { value: '🌸'.repeat(100) } })
    fireEvent.change(field('目標'), { target: { value: 'あ'.repeat(500) } })

    expect(await button('作る')).toBeEnabled()
  })

  it('見送った後や、保存に失敗した後も、書き換えた内容を残す', async () => {
    const dismissed = { ...content, status: 'dismissed' }
    serve({ ...content, status: 'open' })
    mockPost.mockImplementationOnce(async () => {
      serve(dismissed)
      return respond(dismissed)
    })
    renderProposal()
    await button('作る')
    fireEvent.change(field('テーマ'), { target: { value: '俳句の生成' } })

    await userEvent.click(await button('見送る'))
    await screen.findByText('プロジェクトを作るのを見送りました')
    expect(field('テーマ')).toHaveValue('俳句の生成')

    mockPost.mockResolvedValue({
      error: { detail: '失敗' },
      response: new Response(null, { status: 500 }),
    })
    await userEvent.click(await button('作る'))
    await screen.findByRole('alert')
    expect(field('テーマ')).toHaveValue('俳句の生成')
  })

  it('保存できなければ、作ったと出さずに失敗を伝え、もう一度押せる', async () => {
    serve({ ...content, status: 'open' })
    mockPost.mockResolvedValue({
      error: { detail: '失敗' },
      response: new Response(null, { status: 500 }),
    })
    renderProposal()

    await userEvent.click(await button('作る'))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      '保存できませんでした。もう一度お試しください。'
    )
    expect(await button('作る')).toBeEnabled()
    expect(screen.queryByText('プロジェクトを作りました')).not.toBeInTheDocument()
  })

  // 途切れた会話を読み直すときや、チャットを開き直すときに、カードが作り直される
  it('カードが作り直されても、書き換えた内容を残し、保存が終わるまで返事のボタンを押せない', async () => {
    serve({ ...content, status: 'open' })
    const reply = Promise.withResolvers()
    mockPost.mockReturnValue(reply.promise)
    const { remount } = renderProposal()
    await button('作る')
    fireEvent.change(field('テーマ'), { target: { value: '俳句の生成' } })
    await userEvent.click(await button('作る'))
    expect(await button('見送る')).toBeDisabled()

    remount()

    expect(field('テーマ')).toHaveValue('俳句の生成')
    expect(await button('見送る')).toBeDisabled()
    expect(await button('作る')).toBeDisabled()

    serve({ ...accepted, theme: '俳句の生成' })
    reply.resolve(respond({ ...accepted, theme: '俳句の生成' }))
    expect(await screen.findByText('プロジェクトを作りました')).toBeInTheDocument()
  })

  it('保存に失敗したことは、カードが作り直されても伝える', async () => {
    serve({ ...content, status: 'open' })
    mockPost.mockResolvedValue({
      error: { detail: '失敗' },
      response: new Response(null, { status: 500 }),
    })
    const { remount } = renderProposal()
    await userEvent.click(await button('作る'))
    await screen.findByRole('alert')

    remount()

    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expect(await button('作る')).toBeEnabled()
  })

  it('読み込めなければ、そのことを伝える', async () => {
    mockGet.mockResolvedValue({
      error: { detail: '失敗' },
      response: new Response(null, { status: 500 }),
    })
    renderProposal()

    expect(await screen.findByText(/提案を読み込めませんでした/)).toBeInTheDocument()
  })
})
