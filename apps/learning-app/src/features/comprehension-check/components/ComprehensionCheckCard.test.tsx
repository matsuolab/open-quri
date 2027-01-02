import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ComprehensionCheckCard } from './ComprehensionCheckCard'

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

const CHECK_ID = '77777777-7777-7777-7777-777777777777'
const QUESTION_ID = '66666666-6666-6666-6666-666666666666'
const question = { id: QUESTION_ID, text: '問題文', choices: ['A', 'B', 'C'], answer: null }
const skill = { id: '55555555-5555-5555-5555-555555555555', name: '説明できる', status: 'not_yet' }
const check = { id: CHECK_ID, questions: [question], skills: [skill] }
const answered = {
  ...check,
  questions: [{ ...question, answer: { selected: 1, correct: 1, explanation: '解説文' } }],
}

const respond = (data: unknown) => ({ data, response: new Response(null, { status: 200 }) })
const fail = (status: number) => ({
  error: { detail: 'error' },
  response: new Response(null, { status }),
})

function renderCard() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={queryClient}>
      <ComprehensionCheckCard checkId={CHECK_ID} />
    </QueryClientProvider>
  )
}

async function answerB() {
  await userEvent.click(await screen.findByRole('radio', { name: 'B' }))
  await userEvent.click(screen.getByRole('button', { name: '回答' }))
}

describe('ComprehensionCheckCard', () => {
  beforeEach(() => vi.clearAllMocks())

  it('選んだ選択肢を保存し、返ってきた正誤と結果を見せる', async () => {
    mockGet.mockResolvedValue(respond(check))
    mockPost.mockResolvedValue(respond(answered))
    renderCard()

    await answerB()

    expect(await screen.findByText('解説文')).toBeInTheDocument()
    expect(screen.getByText('1問中1問正解')).toBeInTheDocument()
    expect(mockPost).toHaveBeenCalledExactlyOnceWith(
      '/v1/comprehension-checks/{check_id}/questions/{question_id}/answer',
      expect.objectContaining({
        params: { path: { check_id: CHECK_ID, question_id: QUESTION_ID } },
        body: { selected: 1 },
      })
    )
  })

  it('保存に失敗したら伝え、選んだまま押し直すと保存できる', async () => {
    mockGet.mockResolvedValue(respond(check))
    mockPost.mockResolvedValueOnce(fail(500)).mockResolvedValueOnce(respond(answered))
    renderCard()

    await answerB()
    expect(await screen.findByRole('alert')).toHaveTextContent('回答を保存できませんでした')
    expect(screen.getByRole('radio', { name: 'B' })).toBeChecked()
    await userEvent.click(screen.getByRole('button', { name: '回答' }))

    expect(await screen.findByText('解説文')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('読み込めなければ、そのことを伝える', async () => {
    mockGet.mockResolvedValue(fail(404))
    renderCard()

    expect(await screen.findByText(/理解度チェックを読み込めませんでした/)).toBeInTheDocument()
  })
})
