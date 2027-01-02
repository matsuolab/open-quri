import{j as t,P as x,r as S}from"./iframe-DR3iIwjq.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-FaAYzPg-.js";import"./api-context-jwo9gqmJ.js";import{S as g}from"./SidebarContent-4O8gWxfJ.js";import"./themeStore-DKshCCbX.js";import{D as m}from"./DesktopLayout-DP_587ua.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DTMvBSSW.js";import"./createLucideIcon-BbG7_q_t.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-CTfXTQHH.js";import"./dropdown-menu-BWmfxDEc.js";import"./index-RAGaqSdj.js";import"./index-DTCXzMKZ.js";import"./index-Cen4ONm4.js";import"./index-BGLKYSKZ.js";import"./index-CXbq61CZ.js";import"./index-CAVFeCbO.js";import"./index--Uq6vPR4.js";import"./index-DZqD1ce1.js";import"./chevron-right-AZl3o0_b.js";import"./check-DNSrVMT7.js";import"./editable-chat-list-DoLl7aGu.js";import"./button-DuEC3zxs.js";import"./index-BP1BFjtu.js";import"./dialog-7TLi6_5e.js";import"./index-e7DL9mNF.js";import"./x-BXwoa6xV.js";import"./content-locale-CcW5Drcs.js";import"./plus-Bx6z0L-A.js";import"./circle-user-BpUZqOiO.js";import"./chevron-down-B1firiwI.js";import"./settings-CY1JnNzL.js";import"./sun-pAEWl1sw.js";import"./log-out-ClRYVHs2.js";import"./circle-check-4pRhwJtU.js";import"./clock-Df25EuqS.js";import"./middleware-3xuusGPK.js";import"./chevron-left-D4ynU2P0.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,st={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
