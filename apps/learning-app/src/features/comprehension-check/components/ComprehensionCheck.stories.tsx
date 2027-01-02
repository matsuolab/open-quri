import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import type { CheckedSkill, CheckQuestion } from '../types'
import { ComprehensionCheck } from './ComprehensionCheck'

const QUESTIONS: CheckQuestion[] = [
  {
    id: 'question-1',
    text: '手元のデータを学習用と検証用に分けるのは、何を知るためですか？',
    choices: [
      '学習にかかる時間',
      '学習に使っていないデータでの性能',
      '学習データに含まれる間違いの数',
      '必要なデータの量',
    ],
    answer: null,
  },
  {
    id: 'question-2',
    text: '検証用データの結果を見ながら設定を何度も選び直すと、検証用データでの正解率はどうなりやすいですか？',
    choices: [
      '本当の性能より高く出る',
      '本当の性能より低く出る',
      '何度選び直しても本当の性能と一致する',
    ],
    answer: null,
  },
  {
    id: 'question-3',
    text: '学習データの正解率は99%、検証用データの正解率は62%でした。最も考えられるのはどれですか？',
    choices: [
      '学習が足りていない',
      '学習データに合わせすぎている',
      '検証用データが学習に使われている',
    ],
    answer: null,
  },
]

const KEY = [
  {
    correct: 1,
    explanation:
      '学習に使ったデータなら、答えを覚えるだけでも正解できます。使っていないデータで測ると、初めて見るデータでの性能が分かります。',
  },
  {
    correct: 0,
    explanation:
      '検証用データでたまたま良かった設定を選ぶことになるので、正解率は本当の性能より高く出やすくなります。最後の確認には、別に取っておいたデータを使います。',
  },
  {
    correct: 1,
    explanation:
      '学習データだけで正解率が高いのは、そのデータに特有の特徴まで覚えたときに起きます。学習が足りないなら、学習データの正解率も低くなります。',
  },
]

const SKILLS: CheckedSkill[] = [
  { id: 'skill-1', name: 'データを学習用と検証用に分ける理由を説明できる', status: 'can_do' },
  { id: 'skill-2', name: '正解率の差から、過学習かどうかを見分けられる', status: 'not_yet' },
]

const answer = (index: number, selected: number | null): CheckQuestion => ({
  ...QUESTIONS[index],
  answer: { selected, ...KEY[index] },
})

const meta = {
  title: 'Components/comprehension-check/ComprehensionCheck',
  component: ComprehensionCheck,
  tags: ['autodocs'],
  args: {
    questions: QUESTIONS,
    skills: SKILLS,
    onAnswer: fn(),
    isAnswering: false,
    isAnswerError: false,
  },
  decorators: [
    (Story) => (
      <div className="mx-auto flex max-w-2xl flex-col gap-4 p-4 text-sm">
        <p className="self-end rounded-2xl bg-secondary px-4 py-2">理解度を確かめて</p>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ComprehensionCheck>

export default meta
type Story = StoryObj<typeof meta>

function AnswerableCheck(args: React.ComponentProps<typeof ComprehensionCheck>) {
  const [questions, setQuestions] = useState(args.questions)
  return (
    <ComprehensionCheck
      {...args}
      questions={questions}
      onAnswer={(id, selected) =>
        setQuestions((current) =>
          current.map((question, index) =>
            question.id === id ? answer(index, selected) : question
          )
        )
      }
    />
  )
}

/** 最初の問題。選んで「回答」を押すと、正誤と解説の下に次の問題が出て、最後に結果が出ます。 */
export const Answerable: Story = {
  render: (args) => <AnswerableCheck {...args} />,
}

/** 答えが分からないときに、当てずっぽうで選ばずに答える。「まだ」の判定に偶然の正解を混ぜないための選択肢です。 */
export const Unknown: Story = {
  render: (args) => <AnswerableCheck {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('radio', { name: '分からない' }))
    await userEvent.click(canvas.getByRole('button', { name: '回答' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('「分からない」と回答')
  },
}

/** 間違えた後。選んだ答えと正解を並べて見せ、解説を読んでから次の問題に進めます。 */
export const Incorrect: Story = {
  args: { questions: [answer(0, 0), QUESTIONS[1], QUESTIONS[2]] },
}

/** 全問に答えた後。正解した数だけでなく、どの知識・スキルが「まだ」なのかが分かります。 */
export const Finished: Story = {
  args: { questions: [answer(0, 1), answer(1, 0), answer(2, 0)] },
}

/** 回答を保存できなかったとき。選んだ答えは残り、もう一度「回答」を押せます。 */
export const AnswerFailed: Story = {
  args: { isAnswerError: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('radio', { name: '学習にかかる時間' }))
    await expect(canvas.getByRole('button', { name: '回答' })).toBeEnabled()
  },
}

/** コードの名前のように、途中に空白のない長い選択肢。狭い画面でも、途中で折り返して全体が読めます。 */
export const LongChoice: Story = {
  args: {
    questions: [
      {
        id: 'question-long',
        text: '学習用と検証用にデータを分けるときに使うのはどれですか？',
        choices: [
          'sklearn.model_selection.train_test_split',
          'sklearn.preprocessing.StandardScaler',
          'sklearn.metrics.accuracy_score',
        ],
        answer: null,
      },
    ],
  },
  globals: { viewport: { value: 'mobile1' } },
}
