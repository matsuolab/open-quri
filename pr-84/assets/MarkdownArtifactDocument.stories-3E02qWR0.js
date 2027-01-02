import{j as o}from"./iframe-yaa_XYBn.js";import{M as a}from"./MarkdownArtifactDocument-Be2uxEtZ.js";import"./preload-helper-PPVm8Dsz.js";import"./chat-markdown-DuaL-Nk_.js";import"./react-error-boundary-CXmJ_xyg.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-BCK4ZxoK.js";import"./createLucideIcon-BkxA3my9.js";import"./check-Yvw6KX4Q.js";import"./copy-DeIMi2o3.js";const{expect:n}=__STORYBOOK_MODULE_TEST__,s=`# 二分探索のしくみ

並んだ値の中から目当ての値を探すとき、**探す範囲を毎回半分にする**方法です。

## 考え方

1. 範囲の真ん中の値と、探す値を比べる
2. 探す値のほうが大きければ右半分、小さければ左半分を次の範囲にする
3. 見つかるか、範囲が空になるまで繰り返す

## 解いてみせる例

配列 \`[1, 3, 5, 7, 9]\` で 7 を探します。

| 回 | 範囲 | 真ん中 | 比べた結果 |
| - | - | - | - |
| 1 | 1〜9 | 5 | 7 のほうが大きい |
| 2 | 7〜9 | 7 | 見つかった |

値が $n$ 個なら、比べる回数はおよそ $\\log_2 n$ 回です。

\`\`\`python
def search(values, target):
    low, high = 0, len(values) - 1
    while low <= high:
        mid = (low + high) // 2
        if values[mid] == target:
            return mid
        low, high = (mid + 1, high) if values[mid] < target else (low, mid - 1)
    return None
\`\`\`

## 確かめよう

> 値が 1,000 個あるとき、比べる回数はおよそ何回でしょう？
`,y={title:"Components/markdown-artifacts/MarkdownArtifactDocument",component:a,args:{markdown:s},render:t=>o.jsx("div",{className:"h-[480px] w-[480px] overflow-y-auto border border-border",children:o.jsx(a,{...t})})},e={},r={args:{markdown:`![ネットにある図](https://example.com/figure.png)

図は文章と表で説明します。`},play:async({canvas:t})=>{await n(t.queryByRole("img")).not.toBeInTheDocument(),await n(t.getByText("ネットにある図")).toBeInTheDocument()}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source},description:{story:"AI が書いた読み物の教材。見出し・手順・表・数式・コード・確かめの問いを、チャットの回答と同じ見た目で読む",...e.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    markdown: '![ネットにある図](https://example.com/figure.png)\\n\\n図は文章と表で説明します。'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.queryByRole('img')).not.toBeInTheDocument();
    await expect(canvas.getByText('ネットにある図')).toBeInTheDocument();
  }
}`,...r.parameters?.docs?.source},description:{story:"外を指す画像は読み込まず、代わりの文字を出す。原稿に埋め込んだ data: の画像だけを描く",...r.parameters?.docs?.description}}};const f=["読み物の教材","外の画像は読み込まない"];export{f as __namedExportsOrder,y as default,r as 外の画像は読み込まない,e as 読み物の教材};
