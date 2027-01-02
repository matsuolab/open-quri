import { useMutationState, useQueryClient } from '@tanstack/react-query'
import { $desktopApi } from '@/lib/desktop-api'

/** AI がチャットに出した理解度チェックと、問題に答える操作 */
export function useComprehensionCheck(checkId: string) {
  const queryClient = useQueryClient()
  const init = { params: { path: { check_id: checkId } } }
  const { queryKey } = $desktopApi.queryOptions('get', '/v1/comprehension-checks/{check_id}', init)
  const { data: check, isError: isLoadError } = $desktopApi.useQuery(
    'get',
    '/v1/comprehension-checks/{check_id}',
    init
  )

  // カードが作り直されても、保存の途中や失敗が分かるよう、回答の状態はチェックの ID で引く
  const answerKey = ['comprehension-check-answer', checkId]
  const lastAnswer = useMutationState({
    filters: { mutationKey: answerKey },
    select: (mutation) => mutation.state.status,
  }).at(-1)
  const options = {
    mutationKey: answerKey,
    onSuccess: (answered: NonNullable<typeof check>) =>
      queryClient.setQueryData(queryKey, answered),
  }
  const answer = $desktopApi.useMutation(
    'post',
    '/v1/comprehension-checks/{check_id}/questions/{question_id}/answer',
    options
  )
  return {
    check,
    isLoadError,
    answer: (questionId: string, selected: number | null) =>
      answer.mutate({
        params: { path: { check_id: checkId, question_id: questionId } },
        body: { selected },
      }),
    isAnswering: lastAnswer === 'pending',
    isAnswerError: lastAnswer === 'error',
  }
}
