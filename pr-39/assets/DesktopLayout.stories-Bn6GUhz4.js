import{j as t,P as x,r as S}from"./iframe-D5nGy6SP.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-mIOgqkJU.js";import"./api-context-BEDsDXIx.js";import{S as g}from"./SidebarContent-g-egw8eA.js";import"./themeStore-Cp-JZRx4.js";import{D as m}from"./DesktopLayout-Bjz07HiJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CVSnpAEj.js";import"./createLucideIcon-Ccs7bJ-N.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-nR3t_8K7.js";import"./dropdown-menu-DQfopUqt.js";import"./index-Cg0skl4P.js";import"./index-Co9vIUPB.js";import"./index-BNlK7EVf.js";import"./index-CywB35Eb.js";import"./index-Bzjnv0kY.js";import"./index-Bzy07iQl.js";import"./chevron-right-G0awLQ_-.js";import"./editable-chat-list-C2fqoclb.js";import"./button-CB-Zgftk.js";import"./index-BP1BFjtu.js";import"./dialog-CTCDOHG3.js";import"./index-DdwZ8bXZ.js";import"./x-IU60FRVr.js";import"./content-locale-OBoYPDMi.js";import"./plus-B-d0-1wU.js";import"./log-out-DzlVmq_H.js";import"./chevron-down-B1-36KVD.js";import"./settings-CZY5H3kI.js";import"./circle-check-BialXvjP.js";import"./clock-BdqnceZe.js";import"./middleware-3xuusGPK.js";import"./chevron-left-BI80B9vG.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,rt={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const et=["SidebarOpen","SidebarClosed","RightToLeft","LongTitle"];export{s as LongTitle,a as RightToLeft,i as SidebarClosed,o as SidebarOpen,et as __namedExportsOrder,rt as default};
