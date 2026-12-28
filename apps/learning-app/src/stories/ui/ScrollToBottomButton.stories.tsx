import { useRef } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'
import { ScrollToBottomButton } from '@/components/ui/scroll-to-bottom-button'

function ChatLog({ lines }: { lines: number }) {
  const containerRef = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={containerRef}
      role="log"
      aria-label="会話"
      tabIndex={0}
      className="h-80 w-96 overflow-y-auto rounded-lg border border-border p-4"
    >
      <div className="space-y-4 text-sm">
        {Array.from({ length: lines }, (_, i) => (
          <p key={i}>{i + 1} 行目: Attention は、入力の各要素がどれだけ関係するかを計算する。</p>
        ))}
      </div>
      <ScrollToBottomButton scrollContainerRef={containerRef} />
    </div>
  )
}

/** 会話をさかのぼって読んでいるときに、最新の発言へ戻れるようにする。 */
const meta = {
  title: 'Components/ui/ScrollToBottomButton',
  component: ScrollToBottomButton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { scrollContainerRef: { current: null } },
} satisfies Meta<typeof ScrollToBottomButton>

export default meta
type Story = StoryObj<typeof meta>

/** 最新の発言から離れている間だけ、ボタンを出す。 */
export const AwayFromBottom: Story = { render: () => <ChatLog lines={20} /> }

/** 最新の発言が見えているときは、ボタンを出さない。 */
export const AtBottom: Story = { render: () => <ChatLog lines={3} /> }

/** 押すと最新の発言まで動き、ボタンが消える。 */
export const JumpToBottom: Story = {
  render: () => <ChatLog lines={20} />,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: '一番下までスクロール' })
    await waitFor(() => expect(button).toBeVisible())
    await userEvent.click(button)
    await waitFor(() => expect(button).toHaveAttribute('data-visible', 'false'), { timeout: 3000 })
  },
}
