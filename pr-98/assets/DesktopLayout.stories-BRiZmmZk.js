import{j as t,P as x,r as S}from"./iframe-i83ssKp3.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-Bgc4ZI2J.js";import"./api-context-zQ37b8xF.js";import{S as g}from"./SidebarContent-Dho2vS_-.js";import"./themeStore-CR9SvUvf.js";import{D as m}from"./DesktopLayout-BGddFkWC.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQcQER81.js";import"./createLucideIcon-8dk4PxVr.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-NAkZ7td5.js";import"./dropdown-menu-DUfYUQWp.js";import"./index-Wcj-K1qc.js";import"./index-Db_bJotD.js";import"./index-CslQAsRk.js";import"./index-D0eMWbde.js";import"./index-CFEfdO-C.js";import"./index-Da46Xk06.js";import"./index-Badf2zA1.js";import"./index-BCZ28nC2.js";import"./index-BTw6uttj.js";import"./chevron-right-DgYcHEwI.js";import"./check-CB5AQe-i.js";import"./editable-chat-list-gxLzhzD9.js";import"./button-Wsm4wxlm.js";import"./index-BP1BFjtu.js";import"./dialog-BeDq_aKl.js";import"./index-BawnHFRL.js";import"./x-DtNyMozT.js";import"./content-locale-C0J9oarp.js";import"./plus-BvzwnWwJ.js";import"./circle-user-EFiyBsig.js";import"./chevron-down-CISikXsS.js";import"./settings-BKIZ-ezX.js";import"./sun-D52XYFQL.js";import"./log-out-B6sxLOGG.js";import"./circle-check-BuFAaxKh.js";import"./clock-DkPaM6wL.js";import"./middleware-3xuusGPK.js";import"./chevron-left-D69GBrW-.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,nt={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
