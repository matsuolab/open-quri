import { useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import { OverlayPanel } from '@/components/ui/overlay-panel'

function OverlayPanelHarness({
  open,
  onOpenChange,
  ...props
}: ComponentProps<typeof OverlayPanel>) {
  const [isOpen, setIsOpen] = useState(open)
  const handleOpenChange = (next: boolean) => {
    setIsOpen(next)
    onOpenChange(next)
  }
  return (
    <div className="h-dvh space-y-4 bg-background p-6">
      <Button variant="outline" onClick={() => handleOpenChange(true)}>
        パネルを開く
      </Button>
      <p className="text-sm">パネルを開いている間、背後の画面は暗くなり、操作できない。</p>
      <OverlayPanel {...props} open={isOpen} onOpenChange={handleOpenChange} />
    </div>
  )
}

/** 狭い画面で、メニューや詳細を画面の端から重ねて見せる。 */
const meta = {
  title: 'Components/ui/OverlayPanel',
  component: OverlayPanel,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '480px' } } },
  globals: { viewport: { value: 'iphonePro' } },
  args: {
    open: true,
    onOpenChange: fn(),
    side: 'start',
    ariaLabel: 'メニュー',
    children: <p className="p-4 text-sm">パネルの内容</p>,
  },
  render: (args) => <OverlayPanelHarness {...args} />,
} satisfies Meta<typeof OverlayPanel>

export default meta
type Story = StoryObj<typeof meta>

/** サイドメニューは行の始まりの側から重ねる。 */
export const StartSide: Story = {}

/** 詳細は行の終わりの側から重ねる。 */
export const EndSide: Story = {
  args: { side: 'end', ariaLabel: '質問の詳細', className: 'w-96' },
}

/** Esc で閉じて、背後の画面の操作に戻れる。 */
export const CloseWithEscape: Story = {
  play: async ({ args, canvas }) => {
    const page = within(document.body)
    await expect(page.getByRole('dialog', { name: 'メニュー' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect(page.queryByRole('dialog')).not.toBeInTheDocument()
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
    await expect(canvas.getByRole('button', { name: 'パネルを開く' })).toBeVisible()
  },
}
