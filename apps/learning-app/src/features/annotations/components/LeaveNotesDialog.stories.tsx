import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { LeaveNotesDialog } from './LeaveNotesDialog'

/** 保存できていない付箋を残したまま教材閲覧ページを閉じようとしたときの確認。「移動する」を選んだときだけ前の画面へ戻る */
const meta = {
  title: 'Components/annotations/LeaveNotesDialog',
  component: LeaveNotesDialog,
  parameters: { layout: 'fullscreen' },
  args: { open: true, onStay: fn(), onLeave: fn() },
} satisfies Meta<typeof LeaveNotesDialog>

export default meta
type Story = StoryObj<typeof meta>

/** 通信が途切れたまま、または保存が断られたまま閉じようとしたとき。とどまれば付箋の入力は残っている */
export const Default: Story = {}
