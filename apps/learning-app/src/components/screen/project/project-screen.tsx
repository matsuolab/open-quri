import { ArrowUp } from 'lucide-react'
import {
  PromptInput,
  PromptInputActions,
  PromptInputSubmit,
  PromptInputTextarea,
} from '@/components/ui/prompt-input'
import { ChatHistoryList, type ChatHistoryItem } from '@/features/chat'
import { useTranslation } from '@/i18n/messages'

const START_ERRORS = {
  failed: 'project_start_chat_failed',
  too_long: 'project_message_too_long',
} as const

export type ProjectScreenProps = {
  /** 学ぶ人が取り組むテーマ */
  theme: string
  /** テーマの目標。まだ決まっていなければ null */
  goal: string | null
  /** プロジェクトに属するチャット */
  chats: ChatHistoryItem[]
  /** 新しいチャットを始めている間か。二重に始めないよう、入力を止める */
  starting?: boolean
  /** 新しいチャットを始められなかった理由 */
  startError?: keyof typeof START_ERRORS
  /** 新しいチャットの最初の質問を送る */
  onSubmit?: (text: string) => void
  onChatClick?: (chat: ChatHistoryItem) => void
}

/** プロジェクトの画面。テーマと目標を確かめ、続きのチャットを選ぶか、新しいチャットを始める */
export function ProjectScreen({
  theme,
  goal,
  chats,
  starting = false,
  startError,
  onSubmit,
  onChatClick,
}: Readonly<ProjectScreenProps>) {
  const t = useTranslation()
  return (
    <div className="flex h-full flex-col overflow-y-auto px-6">
      <div className="shrink-0 basis-[8vh] lg:basis-[20vh]" />
      <div className="mx-auto w-full max-w-2xl space-y-8 sm:max-w-3xl">
        <div className="space-y-1 text-center">
          <p className="text-xs font-medium text-muted-foreground">{t('project_label')}</p>
          <h1 className="text-2xl font-medium tracking-tight text-foreground" dir="auto">
            {theme}
          </h1>
        </div>

        <section>
          <h2 className="mb-1 text-xs font-medium text-muted-foreground">
            {t('project_goal_heading')}
          </h2>
          {goal === null ? (
            <p className="text-sm text-muted-foreground">{t('project_goal_undecided')}</p>
          ) : (
            <p className="whitespace-pre-wrap text-sm text-foreground" dir="auto">
              {goal}
            </p>
          )}
        </section>

        <div className="space-y-2">
          <PromptInput
            disabled={starting}
            onSubmit={(event) => {
              event.preventDefault()
              const text = new FormData(event.currentTarget).get('message')
              if (!starting && typeof text === 'string' && text.trim()) onSubmit?.(text)
            }}
          >
            <PromptInputTextarea name="message" placeholder={t('project_prompt_placeholder')} />
            <PromptInputActions>
              <PromptInputSubmit>
                <ArrowUp className="size-4" />
                <span className="sr-only">{t('common_send')}</span>
              </PromptInputSubmit>
            </PromptInputActions>
          </PromptInput>
          {startError && (
            <p role="alert" className="text-sm text-destructive">
              {t(START_ERRORS[startError])}
            </p>
          )}
        </div>

        <ChatHistoryList
          heading={t('project_chats_heading')}
          chats={chats}
          onChatClick={onChatClick}
        />
      </div>
      <div className="shrink-0 basis-8" />
    </div>
  )
}
