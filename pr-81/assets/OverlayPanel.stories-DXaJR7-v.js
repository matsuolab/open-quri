import{j as e,r as u}from"./iframe-D4esBrP6.js";import{B as g}from"./button-BjopMpii.js";import{O as l}from"./overlay-panel-CBCdY4cV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-rK53Agc3.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./index-Cb6E39yh.js";import"./index-DW1VGPwX.js";import"./index-DF9zstAl.js";import"./index-BgtONXyl.js";import"./index-D-xabJMa.js";import"./index-BfP618pn.js";import"./index-Da2xsgK7.js";import"./index-1iffYSgr.js";const{expect:r,fn:y,userEvent:h,within:x}=__STORYBOOK_MODULE_TEST__;function B({open:a,onOpenChange:i,...n}){const[d,m]=u.useState(a),p=c=>{m(c),i(c)};return e.jsxs("div",{className:"h-dvh space-y-4 bg-background p-6",children:[e.jsx(g,{variant:"outline",onClick:()=>p(!0),children:"パネルを開く"}),e.jsx("p",{className:"text-sm",children:"パネルを開いている間、背後の画面は暗くなり、操作できない。"}),e.jsx(l,{...n,open:d,onOpenChange:p})]})}const V={title:"Components/ui/OverlayPanel",component:l,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{story:{inline:!1,height:"480px"},description:{component:"狭い画面で、メニューや詳細を画面の端から重ねて見せる。"}}},globals:{viewport:{value:"iphonePro"}},args:{open:!0,onOpenChange:y(),side:"start",ariaLabel:"メニュー",children:e.jsx("p",{className:"p-4 text-sm",children:"パネルの内容"})},render:a=>e.jsx(B,{...a})},t={},o={args:{side:"end",ariaLabel:"質問の詳細",className:"w-96"}},s={play:async({args:a,canvas:i})=>{const n=x(document.body);await r(n.getByRole("dialog",{name:"メニュー"})).toBeVisible(),await h.keyboard("{Escape}"),await r(n.queryByRole("dialog")).not.toBeInTheDocument(),await r(a.onOpenChange).toHaveBeenCalledWith(!1),await r(i.getByRole("button",{name:"パネルを開く"})).toBeVisible()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source},description:{story:"サイドメニューは行の始まりの側から重ねる。",...t.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'end',
    ariaLabel: '質問の詳細',
    className: 'w-96'
  }
}`,...o.parameters?.docs?.source},description:{story:"詳細は行の終わりの側から重ねる。",...o.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas
  }) => {
    const page = within(document.body);
    await expect(page.getByRole('dialog', {
      name: 'メニュー'
    })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(page.queryByRole('dialog')).not.toBeInTheDocument();
    await expect(args.onOpenChange).toHaveBeenCalledWith(false);
    await expect(canvas.getByRole('button', {
      name: 'パネルを開く'
    })).toBeVisible();
  }
}`,...s.parameters?.docs?.source},description:{story:"Esc で閉じて、背後の画面の操作に戻れる。",...s.parameters?.docs?.description}}};const W=["StartSide","EndSide","CloseWithEscape"];export{s as CloseWithEscape,o as EndSide,t as StartSide,W as __namedExportsOrder,V as default};
