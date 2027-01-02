import{j as t,P as x,r as S}from"./iframe-CjnsJ6vJ.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-C5Sc1Fkz.js";import"./api-context-rwIj8qpn.js";import{S as g}from"./SidebarContent-B3nc8FiH.js";import"./themeStore-DTdCmIyK.js";import{D as m}from"./DesktopLayout-BVcBTaRi.js";import"./preload-helper-PPVm8Dsz.js";import"./index-D1_pjeFy.js";import"./createLucideIcon-CkxfydmV.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-DUtmuUiL.js";import"./dropdown-menu-cziKVTY-.js";import"./index-CHQ1PhFY.js";import"./index-BQ8aFY-R.js";import"./index-D5Dsujva.js";import"./index-BiZD26Vn.js";import"./index-Cg4NE3t_.js";import"./index-CUg9tgcs.js";import"./index-dQPPMvx1.js";import"./index-C5w4HPoo.js";import"./chevron-right-BMdUZMS_.js";import"./check-CziSgWX1.js";import"./editable-chat-list-COgPT6NB.js";import"./button-B7qJvN1w.js";import"./index-BP1BFjtu.js";import"./dialog-BQQU2Lgc.js";import"./index-D-nPsIZY.js";import"./x-DEMONaGn.js";import"./content-locale-y3pJVrVR.js";import"./plus-BVoQwWfw.js";import"./circle-user-BfKJurW6.js";import"./chevron-down-FiZe9rDV.js";import"./settings-CH6IBiGA.js";import"./sun-D3Rl2Q2B.js";import"./log-out-B7RD92YJ.js";import"./circle-check-BaKipIFo.js";import"./clock-sF4FL4uv.js";import"./middleware-3xuusGPK.js";import"./chevron-left-CLlTUQL9.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,st={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
