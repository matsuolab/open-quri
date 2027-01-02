import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { CheckQuestion, CheckedSkill } from '../types'
import { ComprehensionCheck } from './ComprehensionCheck'

const first: CheckQuestion = {
  id: 'q1',
  text: '検証用データを分けておくのは何のためですか？',
  choices: ['学習を速くするため', '未知のデータでの性能を見積もるため', '学習データを増やすため'],
  answer: null,
}
const second: CheckQuestion = {
  id: 'q2',
  text: '学習データだけ正解率が高いとき、何が起きていますか？',
  choices: ['過学習', '学習不足', 'データの不足'],
  answer: null,
}
const explanation = '学習に使っていないデータで測ると、未知のデータでの性能が分かります。'
const answered = (selected: number | null): CheckQuestion => ({
  ...first,
  answer: { selected, correct: 1, explanation },
})

function renderCheck(
  questions: CheckQuestion[],
  props: { skills?: CheckedSkill[]; isAnswering?: boolean; isAnswerError?: boolean } = {}
) {
  const onAnswer = vi.fn()
  render(
    <ComprehensionCheck
      questions={questions}
      skills={props.skills ?? []}
      onAnswer={onAnswer}
      isAnswering={props.isAnswering ?? false}
      isAnswerError={props.isAnswerError ?? false}
    />
  )
  return onAnswer
}

const answerButton = () => screen.getByRole('button', { name: '回答' })

describe('ComprehensionCheck', () => {
  it('答えていない最初の問題だけを出し、選ぶまで回答できない', async () => {
    const onAnswer = renderCheck([first, second])

    expect(screen.getByText(first.text)).toBeInTheDocument()
    expect(screen.queryByText(second.text)).not.toBeInTheDocument()
    expect(screen.getByText('問1 / 全2問')).toBeInTheDocument()
    expect(answerButton()).toBeDisabled()

    await userEvent.click(screen.getByRole('radio', { name: first.choices[1] }))
    await userEvent.click(answerButton())

    expect(onAnswer).toHaveBeenCalledExactlyOnceWith('q1', 1)
  })

  it('「分からない」でも回答できる', async () => {
    const onAnswer = renderCheck([first])

    await userEvent.click(screen.getByRole('radio', { name: '分からない' }))
    await userEvent.click(answerButton())

    expect(onAnswer).toHaveBeenCalledExactlyOnceWith('q1', null)
  })

  it.each<{ selected: number | null; verdict: string; marks: Record<number, string> }>([
    { selected: 1, verdict: '正解', marks: { 1: 'あなたの回答・正解' } },
    { selected: 0, verdict: '不正解', marks: { 0: 'あなたの回答', 1: '正解' } },
    { selected: null, verdict: '「分からない」と回答', marks: { 1: '正解' } },
  ])('$verdict のとき、正誤と解説を見せ、次の問題を出す', ({ selected, verdict, marks }) => {
    renderCheck([answered(selected), second])

    const question = screen.getByRole('region', { name: '問1 / 全2問' })
    expect(within(question).getByRole('status')).toHaveTextContent(verdict)
    expect(within(question).getByText(explanation)).toBeInTheDocument()
    expect(
      within(question)
        .getAllByRole('listitem')
        .map((item) => item.textContent)
    ).toEqual(first.choices.map((choice, index) => choice + (marks[index] ?? '')))
    expect(within(question).queryByRole('radio')).not.toBeInTheDocument()
    expect(screen.getByText(second.text)).toBeInTheDocument()
  })

  it('全問に答えたら、知識・スキルごとに「できた」「まだ」を見せる', () => {
    renderCheck([answered(1), { ...second, answer: { selected: 1, correct: 0, explanation } }], {
      skills: [
        { id: 's1', name: '検証用データを分ける理由を説明できる', status: 'can_do' },
        { id: 's2', name: '過学習かどうかを見分けられる', status: 'not_yet' },
      ],
    })

    const result = screen.getByRole('region', { name: '結果' })
    expect(within(result).getByText('2問中1問正解')).toBeInTheDocument()
    expect(
      within(result)
        .getAllByRole('listitem')
        .map((item) => item.textContent)
    ).toEqual(['検証用データを分ける理由を説明できるできた', '過学習かどうかを見分けられるまだ'])
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('答えていない問題があるうちは、結果を見せない', () => {
    renderCheck([answered(1), second])

    expect(screen.queryByRole('region', { name: '結果' })).not.toBeInTheDocument()
  })

  it('回答を保存している間は、選び直しと二重の回答を止める', async () => {
    const onAnswer = renderCheck([first], { isAnswering: true })

    await userEvent.click(screen.getByRole('radio', { name: first.choices[1] }))
    expect(screen.getByRole('radio', { name: first.choices[1] })).not.toBeChecked()
    expect(answerButton()).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(answerButton())
    expect(onAnswer).not.toHaveBeenCalled()
  })

  it('キーボードで回答しても、保存中と失敗の後は「回答」に、成功の後は正誤にフォーカスがある', async () => {
    const props = { skills: [], onAnswer: vi.fn(), isAnswering: false, isAnswerError: false }
    const { rerender } = render(<ComprehensionCheck {...props} questions={[first, second]} />)
    await userEvent.click(screen.getByRole('radio', { name: first.choices[1] }))
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    expect(props.onAnswer).toHaveBeenCalledOnce()

    rerender(<ComprehensionCheck {...props} questions={[first, second]} isAnswering />)
    expect(answerButton()).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(props.onAnswer).toHaveBeenCalledOnce()

    rerender(<ComprehensionCheck {...props} questions={[first, second]} isAnswerError />)
    expect(answerButton()).toHaveFocus()

    rerender(<ComprehensionCheck {...props} questions={[answered(1), second]} />)
    expect(screen.getByRole('status')).toHaveFocus()
  })

  it('答え終えた問題を開いただけでは、フォーカスを動かさない', () => {
    renderCheck([answered(1), second])

    expect(document.body).toHaveFocus()
  })

  it('回答を保存できなかったら伝え、もう一度回答できる', async () => {
    const onAnswer = renderCheck([first], { isAnswerError: true })

    expect(screen.getByRole('alert')).toHaveTextContent('回答を保存できませんでした')
    await userEvent.click(screen.getByRole('radio', { name: first.choices[0] }))
    await userEvent.click(answerButton())
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith('q1', 0)
  })
})
