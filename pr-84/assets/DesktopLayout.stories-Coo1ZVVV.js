import{j as t,P as x,r as S}from"./iframe-yaa_XYBn.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-CoNpeXhk.js";import"./api-context-Dw3-TpRd.js";import{S as g}from"./SidebarContent-XUaCmNX4.js";import"./themeStore-fUi_o7zQ.js";import{D as m}from"./DesktopLayout-CDEI7HvB.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BUgCHebE.js";import"./createLucideIcon-BkxA3my9.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-BCK4ZxoK.js";import"./dropdown-menu-BUVkVhdb.js";import"./index-CNt785vw.js";import"./index-ERPzuE5B.js";import"./index-Cu76C-1-.js";import"./index-hEWvOI2p.js";import"./index-BPDGMhgH.js";import"./index-yBcfaKGx.js";import"./index-Dm8sR3qA.js";import"./index-Doo5WmaV.js";import"./chevron-right-NmCeMic-.js";import"./check-Yvw6KX4Q.js";import"./editable-chat-list-C7c2kGXY.js";import"./button-CvtX1Q2V.js";import"./index-BP1BFjtu.js";import"./dialog-CvWFKzA1.js";import"./index-Cz4XiuLz.js";import"./x-C0uJEa3I.js";import"./content-locale-CEpKsSVy.js";import"./plus-DC0he24n.js";import"./circle-user-D_R6ZR80.js";import"./chevron-down-DHuc6wjk.js";import"./settings-DdJP5Xk0.js";import"./sun-Cf-RzszY.js";import"./log-out-DBNghEJs.js";import"./circle-check-Bj00ZyiY.js";import"./clock-C3iJ9vGT.js";import"./middleware-3xuusGPK.js";import"./chevron-left-DbfLCMK0.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,st={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
