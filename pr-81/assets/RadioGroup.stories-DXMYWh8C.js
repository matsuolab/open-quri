import{j as s,r as m}from"./iframe-D4esBrP6.js";import{L as l}from"./label-BbwuqUjw.js";import{R as d,a as u}from"./radio-group-CKGR2kvx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BtF1Frkz.js";import"./index-BgtONXyl.js";import"./index-D-xabJMa.js";import"./index-BfP618pn.js";import"./index-rK53Agc3.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./index-DW1VGPwX.js";import"./index-DboZQi_9.js";import"./index-Da2xsgK7.js";import"./index-Lk9JWtHV.js";import"./circle-KSnmz_dB.js";import"./createLucideIcon-DWC-yVsZ.js";const{expect:c,userEvent:g}=__STORYBOOK_MODULE_TEST__,y=[{value:"ja",label:"日本語"},{value:"en",label:"English"},{value:"ar",label:"العربية"}];function x(e){const n=m.useId();return s.jsx(d,{...e,children:y.map(({value:i,label:p})=>s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(u,{id:`${n}-${i}`,value:i}),s.jsx(l,{htmlFor:`${n}-${i}`,children:p})]},i))})}const $={title:"Components/ui/RadioGroup",component:d,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"すべての選択肢を見せたまま、1 つだけ選んでもらう。"}}},args:{defaultValue:"ja","aria-label":"表示言語"},render:e=>s.jsx(x,{...e})},r={},a={args:{defaultValue:void 0}},t={args:{disabled:!0}},o={play:async({canvas:e})=>{await g.click(e.getByText("English")),await c(e.getByRole("radio",{name:"English"})).toBeChecked(),await c(e.getByRole("radio",{name:"日本語"})).not.toBeChecked()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source},description:{story:"表示言語のように、いまの値を選んだ状態で始める。",...r.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: undefined
  }
}`,...a.parameters?.docs?.source},description:{story:"初期値を決められないときは、何も選ばずに始める。",...a.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...t.parameters?.docs?.source},description:{story:"保存している間は、選び直せないようにする。",...t.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByText('English'));
    await expect(canvas.getByRole('radio', {
      name: 'English'
    })).toBeChecked();
    await expect(canvas.getByRole('radio', {
      name: '日本語'
    })).not.toBeChecked();
  }
}`,...o.parameters?.docs?.source},description:{story:"ラベルを押しても選べる。",...o.parameters?.docs?.description}}};const D=["Selected","Unselected","Disabled","SelectByLabel"];export{t as Disabled,o as SelectByLabel,r as Selected,a as Unselected,D as __namedExportsOrder,$ as default};
