import { useEffect, useRef } from 'react'
import { CircleAlert } from 'lucide-react'
import type { ChatError } from '../stores/chatStore'

/** 回答できなかった理由と対処。答えられなかった質問の下に、回答の代わりに出す。 */
export function ChatErrorNotice({ error }: Readonly<{ error: ChatError }>) {
  const ref = useRef<HTMLDivElement>(null)

  // 会話は自動では下へ送られないので、画面の外に出たエラーに気づけるようにする
  useEffect(() => {
    ref.current?.scrollIntoView({ block: 'nearest' })
  }, [])

  return (
    <div
      ref={ref}
      role="alert"
      className="flex scroll-my-4 gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-card-foreground"
    >
      <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
      {typeof error === 'string' ? (
        <p>{error}</p>
      ) : (
        <div className="space-y-1">
          <p className="font-medium">{error.title}</p>
          <p className="text-secondary-foreground">{error.description}</p>
        </div>
      )}
    </div>
  )
}
