import{j as t,r as u}from"./iframe-D4esBrP6.js";import{B as x}from"./button-BjopMpii.js";import{C as m}from"./content-preview-dialog-NsRNFKoZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-rK53Agc3.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./dialog-D8cIHVzj.js";import"./index-Cb6E39yh.js";import"./index-DW1VGPwX.js";import"./index-DF9zstAl.js";import"./index-BgtONXyl.js";import"./index-D-xabJMa.js";import"./index-BfP618pn.js";import"./index-Da2xsgK7.js";import"./index-1iffYSgr.js";import"./x-BGiSmLNE.js";import"./createLucideIcon-DWC-yVsZ.js";const{expect:y,userEvent:E,within:g}=__STORYBOOK_MODULE_TEST__;function s({buttonLabel:e="引用元を確認",...i}){const[l,p]=u.useState(!1);return t.jsxs(t.Fragment,{children:[t.jsx(x,{variant:"outline",onClick:()=>p(!0),children:e}),t.jsx(m,{...i,open:l,onOpenChange:p})]})}const R={title:"Components/chat/ContentPreviewDialog",component:m,tags:["autodocs"],parameters:{layout:"centered"}},a="第1回_DL2026S_人工知能の概要とディープラーニングの意義_DL不可",c=t.jsx("div",{className:"flex h-[60vh] items-center justify-center text-sm text-muted-foreground",children:"PDF教材プレビュー"});function d({text:e}){return t.jsx("blockquote",{className:"max-h-32 w-full overflow-y-auto border-l-2 border-muted-foreground/30 pl-3 text-sm text-foreground",children:e})}const r={render:()=>t.jsx(s,{title:a,preview:c,actions:t.jsx(d,{text:"人工知能の概要と、社会での活用事例を説明します。"})})},o={render:()=>t.jsx(s,{title:a,preview:c,actions:t.jsx(d,{text:"人工知能の概要と社会での活用事例を説明します。".repeat(20)})})},n={render:()=>t.jsx(s,{title:a,preview:c}),play:async({canvas:e})=>{await E.click(e.getByRole("button",{name:"引用元を確認"}));const i=g(document.body);await y(await i.findByText("PDF教材プレビュー")).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <DialogStory title={TITLE} preview={preview} actions={<ExcerptBlock text="人工知能の概要と、社会での活用事例を説明します。" />} />
}`,...r.parameters?.docs?.source},description:{story:"引用元クリック時に、教材プレビューと短い引用箇所を確認できる",...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <DialogStory title={TITLE} preview={preview} actions={<ExcerptBlock text={'人工知能の概要と社会での活用事例を説明します。'.repeat(20)} />} />
}`,...o.parameters?.docs?.source},description:{story:"引用箇所が長い場合も、ダイアログ内でスクロールして確認できる",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <DialogStory title={TITLE} preview={preview} />,
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '引用元を確認'
    }));
    // ダイアログは portal で描画されるため document.body から探す
    const body = within(document.body);
    await expect(await body.findByText('PDF教材プレビュー')).toBeVisible();
  }
}`,...n.parameters?.docs?.source},description:{story:"抜粋の無い引用元では actions を渡さないので、フッターごと描画されない",...n.parameters?.docs?.description}}};const N=["WithShortExcerpt","WithLongExcerpt","WithoutExcerpt"];export{o as WithLongExcerpt,r as WithShortExcerpt,n as WithoutExcerpt,N as __namedExportsOrder,R as default};
