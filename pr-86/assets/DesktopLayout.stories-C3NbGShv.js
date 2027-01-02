import{j as t,P as x,r as S}from"./iframe-Cstp5glY.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-sDJ5x4_u.js";import"./api-context-Coy819TO.js";import{S as g}from"./SidebarContent-UtFojL86.js";import"./themeStore-KrlBRAIv.js";import{D as m}from"./DesktopLayout-P9Obt9jY.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BcmwTWQz.js";import"./createLucideIcon-D9kd9-RA.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-k5KilLzz.js";import"./dropdown-menu-BqKuO5T-.js";import"./index-BJ7Dd8N4.js";import"./index-AHhJe-Fm.js";import"./index-Be5Pv0pa.js";import"./index-C2_H6osT.js";import"./index-CSYp3HRU.js";import"./index-CxZAA8ZL.js";import"./index-CuKjr-PG.js";import"./index-DeS2FFVh.js";import"./chevron-right-B_X6UxEm.js";import"./check--ld89XBI.js";import"./editable-chat-list-G3s4MhNZ.js";import"./button-BjA1u0bf.js";import"./index-BP1BFjtu.js";import"./dialog-Cq_aO3k0.js";import"./index-Br2Rmvks.js";import"./x-CxfMOPvU.js";import"./content-locale-W-EEZSzP.js";import"./plus-7fpCPyuF.js";import"./circle-user-4yatgdVV.js";import"./chevron-down-B1kgAP5_.js";import"./settings-CvtceTBB.js";import"./sun-Mezilk04.js";import"./log-out-D1cDin0i.js";import"./circle-check-DRJLp9o4.js";import"./clock-BASLP4va.js";import"./middleware-3xuusGPK.js";import"./chevron-left-DL1pxrD3.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,st={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Attention機構の直感的な理解'
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    sidebarOpen: false
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <DirectionProvider dir="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>]
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: LONG_TITLE
  },
  decorators: [Story => <div className="w-[720px]">
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const title = within(canvasElement).getByText(LONG_TITLE);
    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
    await expect(title).toHaveAttribute('title', LONG_TITLE);
  }
}`,...s.parameters?.docs?.source}}};const nt=["SidebarOpen","SidebarClosed","RightToLeft","LongTitle"];export{s as LongTitle,a as RightToLeft,i as SidebarClosed,o as SidebarOpen,nt as __namedExportsOrder,st as default};
