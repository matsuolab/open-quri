import type { Meta, StoryObj } from '@storybook/react-vite'
import { Download } from 'lucide-react'
import { expect, userEvent, within } from 'storybook/test'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

/** ボタンや省略された文字の意味を、カーソルを乗せるかキーボードで選んだときに短く補う。 */
const meta = {
  title: 'Components/ui/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { defaultOpen: true },
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

const SIDES = ['top', 'right', 'bottom', 'left'] as const

/** アイコンだけのボタンの操作を言葉で補う。 */
export const IconButton: Story = {
  args: { defaultOpen: false },
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="ダウンロード">
          <Download />
        </Button>
      </TooltipTrigger>
      <TooltipContent>ダウンロード</TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByRole('button', { name: 'ダウンロード' }))
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent(
      'ダウンロード'
    )
  },
}

/** 長い文は一定の幅で折り返す。 */
export const LongText: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="outline">質問できない教材</Button>
      </TooltipTrigger>
      <TooltipContent>
        この教材は文字を読み取れなかったため、内容についての質問には答えられません。教材を開いて読むことはできます。
      </TooltipContent>
    </Tooltip>
  ),
}

/** まわりの部品を隠さない向きを選ぶ。 */
export const Sides: Story = {
  render: (args) => (
    <div className="grid grid-cols-2 gap-x-32 gap-y-20 px-24 py-16">
      {SIDES.map((side) => (
        <Tooltip key={side} {...args}>
          <TooltipTrigger asChild>
            <Button variant="outline">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>補足の説明</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}
