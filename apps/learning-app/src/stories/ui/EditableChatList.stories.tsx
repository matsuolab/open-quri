import { useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { EditableChatList } from '@/components/ui/editable-chat-list'
import { mockChats } from '@/stories/fixtures/mock-sidebar-data'
import { renameFirstChat } from '@/stories/rename-first-chat'

function EditableChatListHarness({
  chats: initialChats,
  onRenameChat,
  ...props
}: ComponentProps<typeof EditableChatList>) {
  const [chats, setChats] = useState(initialChats)
  return (
    <EditableChatList
      {...props}
      chats={chats}
      onRenameChat={
        onRenameChat &&
        (async (chat, title) => {
          await onRenameChat(chat, title)
          setChats((prev) => prev.map((c) => (c.id === chat.id ? { ...c, title } : c)))
        })
      }
    />
  )
}

/** チャットの履歴を並べ、選んで開いたり、その場で名前を変えたりする。 */
const meta = {
  title: 'Components/ui/EditableChatList',
  component: EditableChatList,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { chats: mockChats, onChatClick: fn(), onRenameChat: fn() },
  render: (args) => <EditableChatListHarness {...args} />,
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EditableChatList>

export default meta
type Story = StoryObj<typeof meta>

/** コースや講義の画面では、区切り線を入れて並べる。 */
export const History: Story = {}

/** サイドメニューでは詰めて並べ、開いているチャットに背景を付ける。 */
export const Sidebar: Story = {
  args: { variant: 'sidebar', activeChatId: mockChats[1].id },
}

/** 名前を変えられない場所では、操作のメニューを出さない。 */
export const WithoutRename: Story = {
  args: { onRenameChat: undefined },
}

/** 長い題名は折り返さず、行の終わりで薄くして切る。 */
export const LongTitle: Story = {
  args: {
    chats: [
      { id: 'long', title: 'Self-Attention の計算手順と、Multi-Head にする理由を順番に教えて' },
      ...mockChats.slice(0, 2),
    ],
  },
}

/** メニューから名前を変えると、その行が入力欄に変わる。 */
export const Editing: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getAllByRole('button', { name: /その他の操作/ })[0])
    await userEvent.click(within(document.body).getByRole('menuitem', { name: '名前を変更' }))
    await expect(canvas.getByRole('textbox', { name: /の名前を変更$/ })).toHaveFocus()
  },
}

/** Enter で確定すると、新しい名前が一覧に反映される。 */
export const Rename: Story = { play: renameFirstChat }

/** 保存に失敗したら知らせ、入力した名前は残す。 */
export const RenameFailure: Story = {
  args: { onRenameChat: () => Promise.reject(new Error('保存に失敗')) },
  play: async ({ canvas }) => {
    const page = within(document.body)
    await userEvent.click(canvas.getAllByRole('button', { name: /その他の操作/ })[0])
    await userEvent.click(page.getByRole('menuitem', { name: '名前を変更' }))
    const input = canvas.getByRole('textbox', { name: /の名前を変更$/ })
    await userEvent.clear(input)
    await userEvent.type(input, '新しい名前{enter}')
    await expect(
      await page.findByRole('dialog', { name: '操作を完了できませんでした' })
    ).toBeVisible()
  },
}
