import { FolderOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTranslation } from '@/i18n/messages'
import { usePlatform } from '@/lib/platform'
import { useProjectProposal } from '../hooks/useProjectProposal'

/** AI がチャットに出したプロジェクトの提案。学ぶ人が「作る」を押すまで、プロジェクトはできない */
export function ProjectProposal({ proposalId }: Readonly<{ proposalId: string }>) {
  const t = useTranslation()
  const { openProject } = usePlatform()
  const { proposal, isLoadError, accept, dismiss, isReplying, isReplyError } =
    useProjectProposal(proposalId)

  if (!proposal) {
    return isLoadError ? (
      <p className="text-sm text-muted-foreground">{t('project_proposal_load_failed')}</p>
    ) : null
  }

  const isOpen = proposal.status === 'open'
  const heading = {
    open: t('project_proposal_heading'),
    accepted: t('project_proposal_accepted'),
    dismissed: t('project_proposal_dismissed'),
    closed: t('project_proposal_closed'),
  }[proposal.status]

  return (
    <section
      aria-label={heading}
      className="flex flex-col gap-3 rounded-lg border border-border px-4 py-3 text-sm"
    >
      <p className={isOpen ? 'font-medium text-foreground' : 'text-muted-foreground'}>{heading}</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="text-muted-foreground">{t('project_theme_heading')}</dt>
        <dd dir="auto" className="min-w-0 break-words">
          {proposal.theme}
        </dd>
        {proposal.goal !== null && (
          <>
            <dt className="text-muted-foreground">{t('project_goal_heading')}</dt>
            <dd dir="auto" className="min-w-0 break-words">
              {proposal.goal}
            </dd>
          </>
        )}
      </dl>
      {isOpen && (
        <p className="text-xs text-muted-foreground">{t('project_proposal_description')}</p>
      )}
      {(isOpen || proposal.status === 'dismissed') && (
        <div className="flex flex-wrap items-center justify-end gap-2">
          {isReplyError && (
            <p role="alert" className="text-xs text-destructive">
              {t('project_proposal_reply_failed')}
            </p>
          )}
          {isOpen && (
            <Button size="sm" variant="ghost" disabled={isReplying} onClick={dismiss}>
              {t('project_proposal_dismiss')}
            </Button>
          )}
          <Button
            size="sm"
            variant={isOpen ? 'default' : 'outline'}
            disabled={isReplying}
            onClick={accept}
          >
            {t('project_proposal_accept')}
          </Button>
        </div>
      )}
      {proposal.status === 'accepted' && openProject && (
        <div className="flex justify-end">
          <Button size="sm" variant="outline" onClick={() => openProject(proposal.project_id)}>
            <FolderOpen className="size-3.5" />
            {t('chat_tool_open_project')}
          </Button>
        </div>
      )}
    </section>
  )
}
