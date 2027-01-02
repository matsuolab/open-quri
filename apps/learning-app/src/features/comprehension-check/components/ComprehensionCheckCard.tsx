import { useTranslation } from '@/i18n/messages'
import { useComprehensionCheck } from '../hooks/useComprehensionCheck'
import { ComprehensionCheck } from './ComprehensionCheck'

/** AI がチャットに出した理解度チェックを読み、回答を保存するカード */
export function ComprehensionCheckCard({ checkId }: Readonly<{ checkId: string }>) {
  const t = useTranslation()
  const { check, isLoadError, answer, isAnswering, isAnswerError } = useComprehensionCheck(checkId)

  if (!check) {
    return isLoadError ? (
      <p className="text-sm text-muted-foreground">{t('comprehension_check_load_failed')}</p>
    ) : null
  }
  return (
    <ComprehensionCheck
      questions={check.questions}
      skills={check.skills}
      onAnswer={answer}
      isAnswering={isAnswering}
      isAnswerError={isAnswerError}
    />
  )
}
