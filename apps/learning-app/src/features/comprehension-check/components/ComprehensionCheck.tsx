import { useId, useState } from 'react'
import { Check, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useTranslation } from '@/i18n/messages'
import type { CheckedSkill, CheckQuestion } from '../types'

type AnswerProps = Readonly<{
  /** choice は選択肢の位置。「分からない」なら null */
  onAnswer: (questionId: string, choice: number | null) => void
  isAnswering: boolean
  isAnswerError: boolean
}>

type ComprehensionCheckProps = AnswerProps &
  Readonly<{
    questions: CheckQuestion[]
    /** 全問に答えた後に見せる、知識・スキルごとの状態 */
    skills: CheckedSkill[]
  }>

/** チャットの中で受ける理解度チェック。答えた問題は解説と一緒に残り、その下に次の問題が出る */
export function ComprehensionCheck({ questions, skills, ...answerProps }: ComprehensionCheckProps) {
  const t = useTranslation()
  const currentIndex = questions.findIndex((question) => question.answer === null)
  const isFinished = currentIndex === -1
  const shown = isFinished ? questions : questions.slice(0, currentIndex + 1)

  return (
    <section
      aria-label={t('comprehension_check_heading')}
      className="flex flex-col divide-y divide-border rounded-lg border border-border bg-background px-4 text-sm"
    >
      <p className="py-4 font-medium">{t('comprehension_check_heading')}</p>
      {shown.map((question, index) => (
        <section
          key={question.id}
          aria-labelledby={`${question.id}-progress`}
          className="flex flex-col gap-3 py-4"
        >
          <p id={`${question.id}-progress`} className="text-xs text-muted-foreground">
            {t('comprehension_check_progress', { current: index + 1, total: questions.length })}
          </p>
          <p id={`${question.id}-text`} dir="auto" className="leading-relaxed break-words">
            {question.text}
          </p>
          {question.answer === null ? (
            <AnswerForm question={question} {...answerProps} />
          ) : (
            <AnswerReview choices={question.choices} answer={question.answer} />
          )}
        </section>
      ))}
      {isFinished && <CheckResult questions={questions} skills={skills} />}
    </section>
  )
}

const UNKNOWN = 'unknown'

function AnswerForm({
  question,
  onAnswer,
  isAnswering,
  isAnswerError,
}: AnswerProps & Readonly<{ question: CheckQuestion }>) {
  const t = useTranslation()
  const id = useId()
  const [selected, setSelected] = useState('')
  const options = [
    ...question.choices.map((label, index) => ({ value: String(index), label })),
    { value: UNKNOWN, label: t('comprehension_check_unknown') },
  ]

  return (
    <>
      <RadioGroup
        value={selected}
        onValueChange={setSelected}
        disabled={isAnswering}
        aria-labelledby={`${question.id}-text`}
      >
        {options.map(({ value, label }) => (
          <label
            key={value}
            htmlFor={`${id}-${value}`}
            className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 hover:bg-secondary has-data-[state=checked]:border-primary"
          >
            <RadioGroupItem id={`${id}-${value}`} value={value} className="mt-0.5 shrink-0" />
            <span dir="auto" className="min-w-0 break-words">
              {label}
            </span>
          </label>
        ))}
      </RadioGroup>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {isAnswerError && (
          <p role="alert" className="text-xs text-destructive">
            {t('comprehension_check_answer_failed')}
          </p>
        )}
        <Button
          size="sm"
          disabled={selected === '' || isAnswering}
          onClick={() => onAnswer(question.id, selected === UNKNOWN ? null : Number(selected))}
        >
          {t('comprehension_check_answer_button')}
        </Button>
      </div>
    </>
  )
}

function AnswerReview({
  choices,
  answer,
}: Readonly<{ choices: string[]; answer: NonNullable<CheckQuestion['answer']> }>) {
  const t = useTranslation()
  const isCorrect = answer.selected === answer.correct
  const verdict = () => {
    if (isCorrect) return t('comprehension_check_correct')
    if (answer.selected === null) return t('comprehension_check_answered_unknown')
    return t('comprehension_check_incorrect')
  }

  return (
    <>
      <p role="status" className="font-medium">
        {verdict()}
      </p>
      <ul className="flex flex-col gap-2">
        {choices.map((choice, index) => (
          <ReviewedChoice
            key={index}
            choice={choice}
            isSelected={index === answer.selected}
            isCorrect={index === answer.correct}
          />
        ))}
      </ul>
      <div className="flex flex-col gap-1 rounded-lg bg-muted p-3">
        <p className="text-xs text-muted-foreground">{t('comprehension_check_explanation')}</p>
        <p dir="auto" className="leading-relaxed break-words whitespace-pre-wrap">
          {answer.explanation}
        </p>
      </div>
    </>
  )
}

function ReviewedChoice({
  choice,
  isSelected,
  isCorrect,
}: Readonly<{ choice: string; isSelected: boolean; isCorrect: boolean }>) {
  const t = useTranslation()
  const mark = () => {
    if (isSelected && isCorrect) return t('comprehension_check_your_correct_answer')
    if (isSelected) return t('comprehension_check_your_answer')
    return t('comprehension_check_correct_answer')
  }
  const isMarked = isSelected || isCorrect
  const Icon = isCorrect ? Check : X

  return (
    <li
      className={`flex items-start gap-3 rounded-lg border p-3 ${isCorrect ? 'border-primary' : 'border-border'} ${isMarked ? '' : 'text-muted-foreground'}`}
    >
      <span className="mt-0.5 size-4 shrink-0">
        {isMarked && <Icon aria-hidden="true" className="size-4" />}
      </span>
      <span dir="auto" className="min-w-0 flex-1 break-words">
        {choice}
      </span>
      {isMarked && <span className="shrink-0 text-xs text-muted-foreground">{mark()}</span>}
    </li>
  )
}

function CheckResult({
  questions,
  skills,
}: Readonly<{ questions: CheckQuestion[]; skills: CheckedSkill[] }>) {
  const t = useTranslation()
  const correct = questions.filter(
    ({ answer }) => answer !== null && answer.selected === answer.correct
  ).length

  return (
    <section aria-label={t('comprehension_check_result')} className="flex flex-col gap-3 py-4">
      <p className="font-medium">
        {t('comprehension_check_result_summary', { correct, total: questions.length })}
      </p>
      <ul className="flex flex-col gap-2">
        {skills.map((skill) => (
          <li key={skill.id} className="flex items-start justify-between gap-3">
            <span dir="auto" className="min-w-0 break-words">
              {skill.name}
            </span>
            {skill.status === 'can_do' ? (
              <Badge>{t('comprehension_check_can_do')}</Badge>
            ) : (
              <Badge variant="outline">{t('comprehension_check_not_yet')}</Badge>
            )}
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">{t('comprehension_check_can_do_rule')}</p>
    </section>
  )
}
