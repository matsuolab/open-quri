import{j as t,r as S}from"./iframe-DHkqJden.js";import{C as x}from"./chat-markdown-Bp850-0f.js";import"./preload-helper-PPVm8Dsz.js";import"./react-error-boundary-dtEjsUvB.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-8zV2KSDU.js";import"./createLucideIcon-CHPl9Gm1.js";import"./check-D17rWlVm.js";import"./copy-BB24KU98.js";const{expect:r,userEvent:v}=__STORYBOOK_MODULE_TEST__,O={title:"Components/ui/ChatMarkdown",component:x,tags:["autodocs"],parameters:{layout:"padded"}},j=`詳しくは[公式のチュートリアル](https://docs.python.org/ja/3/tutorial/)で確かめられます。[\`list\` の説明](https://docs.python.org/ja/3/library/stdtypes.html#list)もあります。

- 続きは[この講座のチャット](/chat/1)で聞けます
- 出典は脚注にあります[^1]

> [引用の中のリンク](https://docs.python.org/ja/3/)

[^1]: [Python のドキュメント](https://docs.python.org/ja/3/)`,c={args:{children:j},render:n=>t.jsx("div",{className:"chat-markdown mx-auto max-w-2xl",children:t.jsx(x,{...n})}),play:async({canvas:n,canvasElement:i})=>{const e=i.appendChild(document.createElement("span"));e.style.color="var(--link)";const a=getComputedStyle(e).color;e.remove();for(const m of n.getAllByRole("link")){const d=getComputedStyle(m);await r(d.color).toBe(a),await r(d.textDecorationLine).toBe("none")}}},w=[{title:"空行のない箇条書き",markdown:`- عنصر عربي
- English item`},{title:"段落を含む箇条書き",markdown:`- عنصر عربي

- English item`},{title:"英語から始まる箇条書き",markdown:`- English item

- عنصر عربي`},{title:"空行のない番号付きリスト",markdown:`1. عنصر عربي
2. English item`},{title:"段落を含む番号付きリスト",markdown:`1. عنصر عربي

2. English item`},{title:"言語の異なる入れ子リスト",markdown:`- عنصر عربي
  - English nested item
- English item
  - عنصر متداخل`},{title:"同じ項目の異なる言語の段落",markdown:`- English paragraph

  فقرة عربية لاحقة`,itemDirections:["ltr"],paragraphDirections:["ltr","rtl"]},{title:"アラビア語の見出しだけの項目",markdown:`-
  ### عنوان عربي`,itemDirections:["rtl"],headingDirections:["rtl"]},{title:"英語の次にアラビア語の見出しだけを置く項目",markdown:`- English item
- ## عنوان عربي`,itemDirections:["ltr","rtl"],headingDirections:["rtl"]}];function B(){const[n,i]=S.useState("ltr");return t.jsxs("div",{dir:n,className:"mx-auto max-w-2xl space-y-6",children:[t.jsxs("div",{className:"flex gap-2",children:[t.jsx("button",{type:"button",onClick:()=>i("ltr"),children:"LTR"}),t.jsx("button",{type:"button",onClick:()=>i("rtl"),children:"RTL"})]}),w.map(({title:e,markdown:a})=>t.jsxs("section",{"aria-label":e,children:[t.jsx("h2",{children:e}),t.jsx("div",{className:"chat-markdown",children:t.jsx(x,{children:a})})]},e))]})}const l={render:()=>t.jsx(B,{}),play:async({canvas:n,canvasElement:i})=>{const e=i.ownerDocument.defaultView;for(const a of["LTR","RTL"]){await v.click(n.getByRole("button",{name:a}));for(const{title:m,itemDirections:d,paragraphDirections:y,headingDirections:u}of w){const D=n.getByRole("region",{name:m});for(const[f,s]of[...D.querySelectorAll("li")].entries()){const k=[...s.childNodes].filter(o=>!(o instanceof e.HTMLElement&&o.matches("ul, ol"))).map(o=>o.textContent).join("").trim(),p=d?.[f]??(k.startsWith("English")?"ltr":"rtl");await r(e.getComputedStyle(s).direction).toBe(p),await r(e.getComputedStyle(s,"::marker").direction).toBe(p);const C=s.querySelectorAll(":scope > p");for(const[o,h]of[...C].entries()){const g=y?.[o]??p;await r(e.getComputedStyle(h).direction).toBe(g)}const E=s.querySelectorAll(":scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6");for(const[o,h]of[...E].entries()){const g=u?.[o]??p;await r(e.getComputedStyle(h).direction).toBe(g)}}}}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: linkedAnswer
  },
  render: args => <div className="chat-markdown mx-auto max-w-2xl">
      <ChatMarkdown {...args} />
    </div>,
  play: async ({
    canvas,
    canvasElement
  }) => {
    const sample = canvasElement.appendChild(document.createElement('span'));
    sample.style.color = 'var(--link)';
    const linkColor = getComputedStyle(sample).color;
    sample.remove();
    for (const link of canvas.getAllByRole('link')) {
      const style = getComputedStyle(link);
      await expect(style.color).toBe(linkColor);
      await expect(style.textDecorationLine).toBe('none');
    }
  }
}`,...c.parameters?.docs?.source},description:{story:"下線ではなく青色にして、押せる場所を文章の中で見分けられるようにする。",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <MixedDirectionListsStory />,
  play: async ({
    canvas,
    canvasElement
  }) => {
    const window = canvasElement.ownerDocument.defaultView!;
    for (const direction of ['LTR', 'RTL']) {
      await userEvent.click(canvas.getByRole('button', {
        name: direction
      }));
      for (const {
        title,
        itemDirections,
        paragraphDirections,
        headingDirections
      } of listCases) {
        const section = canvas.getByRole('region', {
          name: title
        });
        for (const [itemIndex, item] of [...section.querySelectorAll('li')].entries()) {
          const ownText = [...item.childNodes].filter(child => !(child instanceof window.HTMLElement && child.matches('ul, ol'))).map(child => child.textContent).join('').trim();
          const expectedDirection = itemDirections?.[itemIndex] ?? (ownText.startsWith('English') ? 'ltr' : 'rtl');
          await expect(window.getComputedStyle(item).direction).toBe(expectedDirection);
          await expect(window.getComputedStyle(item, '::marker').direction).toBe(expectedDirection);
          const paragraphs = item.querySelectorAll(':scope > p');
          for (const [paragraphIndex, paragraph] of [...paragraphs].entries()) {
            const paragraphDirection = paragraphDirections?.[paragraphIndex] ?? expectedDirection;
            await expect(window.getComputedStyle(paragraph).direction).toBe(paragraphDirection);
          }
          const headings = item.querySelectorAll(':scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6');
          for (const [headingIndex, heading] of [...headings].entries()) {
            const headingDirection = headingDirections?.[headingIndex] ?? expectedDirection;
            await expect(window.getComputedStyle(heading).direction).toBe(headingDirection);
          }
        }
      }
    }
  }
}`,...l.parameters?.docs?.source},description:{story:"UI 言語や最初の項目に左右されず、各項目の本文とマーカーを同じ方向で読む。",...l.parameters?.docs?.description}}};const H=["Links","MixedDirectionLists"];export{c as Links,l as MixedDirectionLists,H as __namedExportsOrder,O as default};
