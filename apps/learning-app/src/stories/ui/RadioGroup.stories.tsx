import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

const LOCALES = [
  { value: 'ja', label: '日本語' },
  { value: 'en', label: 'English' },
  { value: 'ar', label: 'العربية' },
]

/** すべての選択肢を見せたまま、1 つだけ選んでもらう。 */
const meta = {
  title: 'Components/ui/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { defaultValue: 'ja', 'aria-label': '表示言語' },
  render: (args) => (
    <RadioGroup {...args}>
      {LOCALES.map(({ value, label }) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem id={`locale-${value}`} value={value} />
          <Label htmlFor={`locale-${value}`}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

/** 表示言語のように、いまの値を選んだ状態で始める。 */
export const Selected: Story = {}

/** 初期値を決められないときは、何も選ばずに始める。 */
export const Unselected: Story = { args: { defaultValue: undefined } }

/** 保存している間は、選び直せないようにする。 */
export const Disabled: Story = { args: { disabled: true } }

/** ラベルを押しても選べる。 */
export const SelectByLabel: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText('English'))
    await expect(canvas.getByRole('radio', { name: 'English' })).toBeChecked()
    await expect(canvas.getByRole('radio', { name: '日本語' })).not.toBeChecked()
  },
}
