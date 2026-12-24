import { useCallback } from 'react'
import { useQueryClient } from '@tanstack/react-query'

/** 表示しているプロジェクトの一覧と画面を、読み直させる */
export function useProjectsRefetch(): () => void {
  const queryClient = useQueryClient()
  return useCallback(() => {
    void queryClient.invalidateQueries({
      predicate: ({ queryKey: [, path] }) => String(path).startsWith('/v1/projects'),
    })
  }, [queryClient])
}
