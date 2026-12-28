import type { StoryContext } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

/** チャット一覧の先頭のチャットの名前を変え、一覧に反映されることを確かめる play function */
export async function renameFirstChat({ canvas }: Pick<StoryContext, 'canvas'>) {
  await userEvent.click(canvas.getAllByRole('button', { name: /その他の操作/ })[0])
  await userEvent.click(within(document.body).getByRole('menuitem', { name: '名前を変更' }))
  const input = canvas.getByRole('textbox', { name: /の名前を変更$/ })
  await userEvent.clear(input)
  await userEvent.type(input, 'Attentionの復習{enter}')
  await expect(canvas.getByText('Attentionの復習')).toBeVisible()
}
