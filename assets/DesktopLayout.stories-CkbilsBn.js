import{j as t,P as x,r as S}from"./iframe-DHkqJden.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-DoSCUcdd.js";import"./api-context-DXoLAslP.js";import{S as g}from"./SidebarContent-D-xgH26I.js";import"./themeStore-Do9t-yzy.js";import{D as m}from"./DesktopLayout-CCfHye0v.js";import"./preload-helper-PPVm8Dsz.js";import"./index-IzyCG3mv.js";import"./createLucideIcon-CHPl9Gm1.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-8zV2KSDU.js";import"./dropdown-menu-Dv-20nTv.js";import"./index-0EQ4PyPE.js";import"./index-DacjWEAe.js";import"./index-qeT7XyoZ.js";import"./index-Dk7fjoZt.js";import"./index-DsQ9iTNx.js";import"./index-CONZhxoD.js";import"./index-BTyApQ9p.js";import"./index-CfxRpwbJ.js";import"./chevron-right-CwsetQcY.js";import"./check-D17rWlVm.js";import"./editable-chat-list-jNksJWct.js";import"./button-CvPvO1Kb.js";import"./index-BP1BFjtu.js";import"./dialog-D6Sl1ORo.js";import"./index-C2M3W7oV.js";import"./x-Dih16JSO.js";import"./content-locale-xdgKtmqo.js";import"./plus-BlngsfWC.js";import"./circle-user-CKErgRuI.js";import"./chevron-down-U5bGxK6B.js";import"./settings-C81JxY6S.js";import"./sun-Dqg1LjWb.js";import"./log-out-GK6RKRiS.js";import"./circle-check-D1I5xChW.js";import"./clock-9GJBLRgR.js";import"./middleware-3xuusGPK.js";import"./chevron-left-BohK8f9p.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,st={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
