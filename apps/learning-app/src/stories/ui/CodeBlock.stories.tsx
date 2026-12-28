import type { Meta, StoryObj } from '@storybook/react-vite'
import { CodeBlock } from '@/components/ui/code-block'

const ATTENTION = `import torch
import torch.nn.functional as F


def attention(q, k, v):
    """Scaled Dot-Product Attention"""
    scores = q @ k.transpose(-2, -1) / k.size(-1) ** 0.5
    return F.softmax(scores, dim=-1) @ v`

/** 回答に含まれるコードを、言語名とコピーのボタンを付けて見せる。 */
const meta = {
  title: 'Components/ui/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
  args: { code: ATTENTION, language: 'python' },
  decorators: [
    (Story) => (
      <div className="chat-markdown w-[36rem] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

/** 言語が分かるコードには色を付ける。 */
export const Highlighted: Story = {}

/** 言語の指定がないときは、色を付けずに見せる。 */
export const WithoutLanguage: Story = {
  args: { language: undefined, code: 'Attention(Q, K, V) = softmax(QK^T / √d_k) V' },
}

/** 長い行は折り返さず、枠の中で横に動かして読む。 */
export const LongLine: Story = {
  args: {
    language: 'bash',
    code: 'python train.py --model transformer --layers 12 --heads 8 --hidden-size 768 --batch-size 64 --learning-rate 3e-4 --epochs 20',
  },
}
