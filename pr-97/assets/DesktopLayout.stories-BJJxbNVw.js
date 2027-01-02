import{j as t,P as x,r as S}from"./iframe-CJkida47.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-C_FuESZo.js";import"./api-context-B2oLA8gS.js";import{S as g}from"./SidebarContent-klcSjfqb.js";import"./themeStore-Cbn5SnJN.js";import{D as m}from"./DesktopLayout-Da_s_fsM.js";import"./preload-helper-PPVm8Dsz.js";import"./index-C7cbvsoY.js";import"./createLucideIcon-Dqhj70DO.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-BF4cNboF.js";import"./dropdown-menu-BBROZ4qB.js";import"./index-lUEZ7xK5.js";import"./index-Lv_acKYz.js";import"./index-iMUnvLDN.js";import"./index-Bxh-ijg9.js";import"./index-B8-mDPTj.js";import"./index-C-gllhEE.js";import"./index-DiRze4E6.js";import"./index-DhIJFQmv.js";import"./index-h1tf7OcD.js";import"./chevron-right-D0nXaMAF.js";import"./check-oqbnhOVh.js";import"./editable-chat-list-Dn7AbyXI.js";import"./button-BoYMaS4N.js";import"./index-BP1BFjtu.js";import"./dialog-B1viWIJT.js";import"./index-BkSrsIGj.js";import"./x-CO7q0cJa.js";import"./content-locale-Ck6mNR4E.js";import"./plus-BrJdVy5S.js";import"./circle-user-BUHYt7oc.js";import"./chevron-down-KWDeKtvy.js";import"./settings-BqQxj_bh.js";import"./sun-BLU8_Phw.js";import"./log-out-0Q6QfU1Y.js";import"./circle-check-Bu4AAS8C.js";import"./clock-D8Jjk3mL.js";import"./middleware-3xuusGPK.js";import"./chevron-left-DINKlNqQ.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,nt={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const pt=["SidebarOpen","SidebarClosed","RightToLeft","LongTitle"];export{s as LongTitle,a as RightToLeft,i as SidebarClosed,o as SidebarOpen,pt as __namedExportsOrder,nt as default};
