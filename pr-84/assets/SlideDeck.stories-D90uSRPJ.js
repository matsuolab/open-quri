import{j as p,r as A}from"./iframe-yaa_XYBn.js";import{c as D}from"./client-DAB7d16r.js";import{r as N}from"./index-CoNpeXhk.js";import{r as F,S as q,a as j,b as P,c as O}from"./SlideDeck-D9txqdFu.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BUgCHebE.js";import"./messages-BCK4ZxoK.js";import"./parse-quri-figure-tjuiBd9T.js";import"./chat-figure-DuqP1ZRu.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./button-CvtX1Q2V.js";import"./index-ERPzuE5B.js";import"./index-BP1BFjtu.js";import"./dialog-CvWFKzA1.js";import"./index-Cz4XiuLz.js";import"./index-CNt785vw.js";import"./index-BPDGMhgH.js";import"./index-Cu76C-1-.js";import"./index-yBcfaKGx.js";import"./x-C0uJEa3I.js";import"./createLucideIcon-BkxA3my9.js";import"./material-document-0HfTMMqY.js";import"./download-CJl8hWWb.js";import"./chevron-left-DbfLCMK0.js";import"./chevron-right-NmCeMic-.js";function V(t){if(t.kind!=="sequence")return[];const e=[],n=new Set;return t.messages.forEach((a,s)=>{const i=a.from===a.to;if(a.reply&&!i&&!n.has(`${a.to}->${a.from}`)){const c=t.actors[a.to],l=t.actors[a.from];e.push(`メッセージ ${s+1}「${a.label}」は返事として描かれているが、それより前に${c}から${l}へのメッセージがない。返事でなければ reply を付けない`)}n.add(`${a.from}->${a.to}`)}),e}const W=16,G=4,I=()=>new Promise(t=>requestAnimationFrame(()=>t())),H="clipPath, defs, mask, marker, symbol, pattern";function J(t){const e=t.closest("[clip-path]"),n=/url\(#(.+)\)/.exec(e?.getAttribute("clip-path")??"")?.[1],a=n?t.ownerDocument.getElementById(n):null,s=e?.getScreenCTM();if(!a||!s)return null;const i=[...a.children].filter(o=>o instanceof SVGGraphicsElement).flatMap(o=>{const{x:r,y:d,width:C,height:M}=o.getBBox();return[[r,d],[r+C,d],[r,d+M],[r+C,d+M]].map(([L,_])=>new DOMPoint(L,_).matrixTransform(s))});if(i.length===0)return null;const c=Math.min(...i.map(o=>o.x)),l=Math.min(...i.map(o=>o.y));return new DOMRect(c,l,Math.max(...i.map(o=>o.x))-c,Math.max(...i.map(o=>o.y))-l)}function K(t){if(t instanceof SVGElement&&t.closest(H))return null;const e=t.getBoundingClientRect(),n=t instanceof SVGElement?J(t):null;if(!n)return e;const a=Math.max(e.left,n.left),s=Math.max(e.top,n.top),i=Math.min(e.right,n.right),c=Math.min(e.bottom,n.bottom);return i>a&&c>s?new DOMRect(a,s,i-a,c-s):null}function R(t){const e=t.getBoundingClientRect(),n=getComputedStyle(t),a=e.bottom-Number.parseFloat(n.paddingBottom),s=e.right-Number.parseFloat(n.paddingRight);let i=0,c=0;for(const o of t.querySelectorAll("*")){const r=K(o);!r||r.width===0&&r.height===0||(i=Math.max(i,r.bottom-a,e.top-r.top),c=Math.max(c,r.right-s,e.left-r.left))}const l=[...t.querySelectorAll("pre")].some(o=>o.scrollWidth>o.clientWidth+2);return i>W||c>G||l}async function T(t){const e=F(t),n=e.slides.flatMap((l,o)=>l.invalidFigureCount>0?[o+1]:[]),a=e.slides.flatMap((l,o)=>l.figures.flatMap(r=>V(r).map(d=>({slide:o+1,issue:d})))),s=document.createElement("div");s.style.cssText=`position:absolute;left:-${q*2}px;top:0;width:${q}px`,s.dir="ltr";const i=document.createElement("style");i.textContent=e.css,s.append(i),document.body.append(s);const c=[];try{for(const o of e.slides){const r=document.createElement("div");r.style.cssText=`width:${q}px;height:${j}px;overflow:hidden`,s.append(r);const d=D.createRoot(r);c.push({frame:r,root:d}),N.flushSync(()=>d.render(p.jsx(P,{slide:o})))}await I(),await I();const l=c.flatMap(({frame:o},r)=>{const d=o.querySelector("section");return d&&R(d)?[r+1]:[]});return{slides:e.slides.length,overflowing:l,invalidFigures:n,figureIssues:a}}finally{for(const{root:l}of c)l.unmount();s.remove()}}const{expect:m,within:u}=__STORYBOOK_MODULE_TEST__,Y=JSON.stringify({kind:"sequence",title:"注文の作成と再送",caption:"同じキーで再送しても、注文は 1 件のまま",actors:["クライアント","注文 API"],messages:[{from:0,to:1,label:"作成（キー K）"},{from:1,to:0,label:"成功：注文 42",reply:!0},{from:0,to:1,label:"再送（キー K）",emphasis:!0},{from:1,to:0,label:"成功：注文 42（変更なし）",reply:!0}]}),U=JSON.stringify({kind:"steps",title:"縮小の過程",caption:"失敗を保ったまま、入力を小さくしていく",items:[{label:"100：最初の反例"},{label:"88 → 83 → 81",detail:"失敗する候補だけを残す"},{label:"80：縮小した反例"}]}),X=`---
marp: true
theme: meridian
paginate: true
---

<!-- _class: lead -->

## 第1週｜プロパティによる仕様の記述

例を並べるのではなく、成り立つべき性質を書く。

---

<!-- header: 第1章 例と性質 -->

## 例と性質は、何を主張するか

前のスライドの問いを、加算の例で比べる。

| | 例ベーステスト | PBT |
|---|---|---|
| 主張 | \`add(1, 2)\` は \`3\` | 任意の $x$ で \`add(x, 0) == x\` |

**全称量化（universal quantification）**は「どの入力でも」を表す。

*出典: 説明のための例*

---

## 再送しても結果が変わらない

性質を、状態を持つ API に当てはめる。

\`\`\`quri-figure
${Y}
\`\`\`

*出典: 説明のための例*

---

## 縮小は失敗を保って入力を単純にする

\`\`\`quri-figure
${U}
\`\`\`

*出典: 説明のための例*
`,$e={title:"Features/slides/SlideDeck",component:O,args:{markdown:X,slideIndex:0,onSlideIndexChange:()=>{}},render:function(e){const[n,a]=A.useState(e.slideIndex);return p.jsx("div",{className:"w-[640px]",children:p.jsx(O,{...e,slideIndex:n,onSlideIndexChange:a})})}},g={},f={args:{slideIndex:1}},y={args:{slideIndex:2},play:async({canvasElement:t})=>{const e=u(t);await m(await e.findByText("注文の作成と再送")).toBeVisible()}},h={args:{slideIndex:3},play:async({canvasElement:t})=>{const n=(await u(t).findByText("80：縮小した反例")).closest("ol, ul");await m(getComputedStyle(n).listStyleType).toBe("none")}},z=Array.from({length:16},(t,e)=>`- 項目 ${e+1}：一行に収まる長さの説明です`).join(`
`),Q=`\`\`\`python
def ${"a".repeat(140)}():
    pass
\`\`\``,x={args:{markdown:`---
marp: true
theme: meridian
---

## 収まる

短い本文

---

## 縦にはみ出す

${z}

---

## 横にはみ出す

${Q}
`},play:async({args:t})=>{const e=await T(t.markdown);await m(e.overflowing).toEqual([2,3])}},w={args:{markdown:`---
marp: true
theme: meridian
---

## 箇条書き

- 印の付く項目
- もう一つ

1. 番号の付く項目
2. もう一つ
`},play:async({canvasElement:t})=>{const e=u(t),n=(await e.findByText("印の付く項目")).closest("ul"),a=(await e.findByText("番号の付く項目")).closest("ol");await m(getComputedStyle(n).listStyleType).toBe("disc"),await m(getComputedStyle(a).listStyleType).toBe("decimal")}},Z=JSON.stringify({kind:"function_plot",title:"範囲の外まで続く線",caption:"軸の範囲の外の部分は切り取って描く",y:{min:0,max:1},data:[{label:"a",points:[[0,-100],[1,0]]}]}),v={args:{markdown:`---
marp: true
theme: meridian
---

## 図

\`\`\`quri-figure
${Z}
\`\`\`
`},play:async({args:t})=>{const e=await T(t.markdown);await m(e.overflowing).toEqual([])}},ee=JSON.stringify({kind:"bars",title:"縦軸の名前が長すぎる棒グラフ",caption:"縦軸の名前は折り返さずに縦に描く",y:{label:"とても長い縦軸の名前".repeat(8)},items:[{label:"A",value:1},{label:"B",value:2}]}),S={args:{markdown:`---
marp: true
theme: meridian
---

## 図

\`\`\`quri-figure
${ee}
\`\`\`
`},play:async({args:t})=>{const e=await T(t.markdown);await m(e.overflowing).toEqual([1])}};function $(t){const e=document.createElement("section");e.style.cssText="position:absolute;left:200px;top:200px;width:400px;height:300px;padding:20px;box-sizing:border-box";const n=document.createElement("div");return n.style.cssText=`height:20px;${t}`,e.append(n),document.body.append(e),e}const E={play:async()=>{const t=[$("width:100px"),$("width:100px;margin-left:-80px"),$("width:100px;margin-top:-80px")];try{await m(t.map(e=>R(e))).toEqual([!1,!0,!0])}finally{for(const e of t)e.remove()}}},te=JSON.stringify({kind:"steps",title:"短い二つの手順",caption:"右から左の言語の画面でも、表示と同じ向きで測る",items:[{label:"読む",detail:"原稿を読む。"},{label:"直す",detail:"一部を直す。"}]}),B={args:{markdown:`---
marp: true
theme: meridian
---

## 図

\`\`\`quri-figure
${te}
\`\`\`
`},play:async({args:t})=>{const e=document.documentElement.dir;document.documentElement.dir="rtl";try{const n=await T(t.markdown);await m(n.overflowing).toEqual([])}finally{document.documentElement.dir=e}}},b={decorators:[t=>p.jsx("div",{dir:"rtl",children:p.jsx(t,{})})],play:async({canvasElement:t})=>{const n=await u(t).findByRole("heading",{name:"第1週｜プロパティによる仕様の記述"}),s=n.closest(".overflow-hidden").getBoundingClientRect(),i=n.getBoundingClientRect();await m(i.left).toBeGreaterThanOrEqual(s.left),await m(i.right).toBeLessThanOrEqual(s.right)}},k={args:{slideIndex:2},decorators:[t=>p.jsx("div",{className:"dark",children:p.jsx(t,{})})],play:async({canvasElement:t})=>{const n=await u(t).findByText("注文の作成と再送"),a=getComputedStyle(n.closest("figure")).getPropertyValue("--foreground");await m(a.replaceAll(" ","")).toContain("oklch(000")}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    slideIndex: 1
  }
}`,...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    slideIndex: 2
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText('注文の作成と再送')).toBeVisible();
  }
}`,...y.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    slideIndex: 3
  },
  play: async ({
    canvasElement
  }) => {
    // 図の中の手順の番号は図が描くので、スライドのリストの印を付けない
    const canvas = within(canvasElement);
    const list = (await canvas.findByText('80：縮小した反例')).closest('ol, ul') as HTMLElement;
    await expect(getComputedStyle(list).listStyleType).toBe('none');
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    markdown: \`---\\nmarp: true\\ntheme: meridian\\n---\\n\\n## 収まる\\n\\n短い本文\\n\\n---\\n\\n## 縦にはみ出す\\n\\n\${longList}\\n\\n---\\n\\n## 横にはみ出す\\n\\n\${longCode}\\n\`
  },
  play: async ({
    args
  }) => {
    // 表示と同じ部品で描いて測るので、実際のブラウザでだけ確かめられる
    const report = await checkSlides(args.markdown);
    await expect(report.overflowing).toEqual([2, 3]);
  }
}`,...x.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    markdown: \`---\\nmarp: true\\ntheme: meridian\\n---\\n\\n## 箇条書き\\n\\n- 印の付く項目\\n- もう一つ\\n\\n1. 番号の付く項目\\n2. もう一つ\\n\`
  },
  play: async ({
    canvasElement
  }) => {
    // アプリの CSS（Tailwind の初期化）がリストの印を消すので、テーマで付け直していることを確かめる
    const canvas = within(canvasElement);
    const bullet = (await canvas.findByText('印の付く項目')).closest('ul') as HTMLElement;
    const numbered = (await canvas.findByText('番号の付く項目')).closest('ol') as HTMLElement;
    await expect(getComputedStyle(bullet).listStyleType).toBe('disc');
    await expect(getComputedStyle(numbered).listStyleType).toBe('decimal');
  }
}`,...w.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    markdown: \`---\\nmarp: true\\ntheme: meridian\\n---\\n\\n## 図\\n\\n\\\`\\\`\\\`quri-figure\\n\${clippedPlot}\\n\\\`\\\`\\\`\\n\`
  },
  play: async ({
    args
  }) => {
    // 図の中で切り取られて見えない部分は、表示ではスライドからはみ出さない
    const report = await checkSlides(args.markdown);
    await expect(report.overflowing).toEqual([]);
  }
}`,...v.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    markdown: \`---\\nmarp: true\\ntheme: meridian\\n---\\n\\n## 図\\n\\n\\\`\\\`\\\`quri-figure\\n\${longAxisLabel}\\n\\\`\\\`\\\`\\n\`
  },
  play: async ({
    args
  }) => {
    // 図の枠は文字を切り取らないので、縦に長い軸の名前はスライドの下端を越えて見える
    const report = await checkSlides(args.markdown);
    await expect(report.overflowing).toEqual([1]);
  }
}`,...S.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  play: async () => {
    // 長い補助線の名前などは右端を揃えて左へ伸びるので、右と下が収まっていても左や上で欠ける
    const sections = [slideWith('width:100px'), slideWith('width:100px;margin-left:-80px'), slideWith('width:100px;margin-top:-80px')];
    try {
      await expect(sections.map(section => measureOverflow(section))).toEqual([false, true, true]);
    } finally {
      for (const section of sections) section.remove();
    }
  }
}`,...E.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    markdown: \`---\\nmarp: true\\ntheme: meridian\\n---\\n\\n## 図\\n\\n\\\`\\\`\\\`quri-figure\\n\${twoSteps}\\n\\\`\\\`\\\`\\n\`
  },
  play: async ({
    args
  }) => {
    // 表示は dir="ltr" の中で描くので、画面全体が右から左でも、検査で図が右に寄ってはみ出しと数えない
    const previous = document.documentElement.dir;
    document.documentElement.dir = 'rtl';
    try {
      const report = await checkSlides(args.markdown);
      await expect(report.overflowing).toEqual([]);
    } finally {
      document.documentElement.dir = previous;
    }
  }
}`,...B.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div dir="rtl">
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    // 縮小の基準（左上）とスライドの置き場所がずれると、枠の外へ出て見えなくなる
    const canvas = within(canvasElement);
    const heading = await canvas.findByRole('heading', {
      name: '第1週｜プロパティによる仕様の記述'
    });
    const frame = heading.closest('.overflow-hidden') as HTMLElement;
    const frameBox = frame.getBoundingClientRect();
    const headingBox = heading.getBoundingClientRect();
    await expect(headingBox.left).toBeGreaterThanOrEqual(frameBox.left);
    await expect(headingBox.right).toBeLessThanOrEqual(frameBox.right);
  }
}`,...b.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    slideIndex: 2
  },
  decorators: [Story => <div className="dark">
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    // 図の地は明るいので、アプリがダークモードでも図の文字の色は明るい地に合わせる
    const canvas = within(canvasElement);
    const title = await canvas.findByText('注文の作成と再送');
    const color = getComputedStyle(title.closest('figure') as HTMLElement).getPropertyValue('--foreground');
    await expect(color.replaceAll(' ', '')).toContain('oklch(000');
  }
}`,...k.parameters?.docs?.source}}};const Ce=["表紙","表と太字","シーケンス図","ステップ図","はみ出しの検査","箇条書き","切り取られた図はみ出しに数えない","図の中でも切り取られない文字のはみ出しは数える","左と上へのはみ出しも数える","右から左の言語の画面でも表示と同じ向きで測る","右から左の言語の画面","ダークモードの画面"];export{Ce as __namedExportsOrder,$e as default,x as はみ出しの検査,y as シーケンス図,h as ステップ図,k as ダークモードの画面,v as 切り取られた図はみ出しに数えない,b as 右から左の言語の画面,B as 右から左の言語の画面でも表示と同じ向きで測る,S as 図の中でも切り取られない文字のはみ出しは数える,E as 左と上へのはみ出しも数える,w as 箇条書き,f as 表と太字,g as 表紙};
