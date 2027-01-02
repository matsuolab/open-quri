import{j as t,r as l}from"./iframe-D4esBrP6.js";import{S as p}from"./scroll-to-bottom-button-ChGTHhNO.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BjopMpii.js";import"./index-rK53Agc3.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./messages-CgXvzkt-.js";import"./chevron-down-CMylZQzN.js";import"./createLucideIcon-DWC-yVsZ.js";const{expect:c,userEvent:d,waitFor:m}=__STORYBOOK_MODULE_TEST__;function n({lines:a}){const e=l.useRef(null);return t.jsxs("div",{ref:e,role:"log","aria-label":"会話",className:"h-80 w-96 overflow-y-auto rounded-lg border border-border p-4",children:[t.jsx("div",{className:"space-y-4 text-sm",children:Array.from({length:a},(u,i)=>t.jsxs("p",{children:[i+1," 行目: Attention は、入力の各要素がどれだけ関係するかを計算する。"]},i))}),t.jsx(p,{scrollContainerRef:e})]})}const A={title:"Components/ui/ScrollToBottomButton",component:p,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"会話をさかのぼって読んでいるときに、最新の発言へ戻れるようにする。"}}},args:{scrollContainerRef:{current:null}}},o={render:()=>t.jsx(n,{lines:20})},r={render:()=>t.jsx(n,{lines:3})},s={render:()=>t.jsx(n,{lines:20}),play:async({canvas:a})=>{const e=a.getByRole("button",{name:"一番下までスクロール"});await m(()=>c(e).toBeVisible()),await d.click(e),await m(()=>c(e).toHaveAttribute("data-visible","false"),{timeout:3e3})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <ChatLog lines={20} />
}`,...o.parameters?.docs?.source},description:{story:"最新の発言から離れている間だけ、ボタンを出す。",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <ChatLog lines={3} />
}`,...r.parameters?.docs?.source},description:{story:"最新の発言が見えているときは、ボタンを出さない。",...r.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <ChatLog lines={20} />,
  play: async ({
    canvas
  }) => {
    const button = canvas.getByRole('button', {
      name: '一番下までスクロール'
    });
    await waitFor(() => expect(button).toBeVisible());
    await userEvent.click(button);
    await waitFor(() => expect(button).toHaveAttribute('data-visible', 'false'), {
      timeout: 3000
    });
  }
}`,...s.parameters?.docs?.source},description:{story:"押すと最新の発言まで動き、ボタンが消える。",...s.parameters?.docs?.description}}};const R=["AwayFromBottom","AtBottom","JumpToBottom"];export{r as AtBottom,o as AwayFromBottom,s as JumpToBottom,R as __namedExportsOrder,A as default};
