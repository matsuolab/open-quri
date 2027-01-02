import{j as t,P as x,r as S}from"./iframe-D4esBrP6.js";import{m as T}from"./mock-sidebar-data-DaIFAksF.js";import"./index-D-xabJMa.js";import"./api-context-0Ts12BmX.js";import{S as g}from"./SidebarContent-D6qXZ2IZ.js";import"./themeStore-vup6HBdJ.js";import{D as m}from"./DesktopLayout-DnE_9p11.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BfP618pn.js";import"./createLucideIcon-DWC-yVsZ.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-CgXvzkt-.js";import"./dropdown-menu-CMVFvklF.js";import"./index-DW1VGPwX.js";import"./index-rK53Agc3.js";import"./index-BgtONXyl.js";import"./index-DboZQi_9.js";import"./index-Da2xsgK7.js";import"./index-DF9zstAl.js";import"./index-1iffYSgr.js";import"./index-CDn3cvVp.js";import"./index-Lk9JWtHV.js";import"./chevron-right-Cv2CQAOr.js";import"./check-C8mrG9nO.js";import"./editable-chat-list-BS9rPjD9.js";import"./button-BjopMpii.js";import"./index-BP1BFjtu.js";import"./dialog-D8cIHVzj.js";import"./index-Cb6E39yh.js";import"./x-BGiSmLNE.js";import"./content-locale-CeAjyRKc.js";import"./plus-BTEOhc1j.js";import"./circle-user-C-Y-EHmB.js";import"./chevron-down-CMylZQzN.js";import"./settings-CQfzuXg9.js";import"./sun-CU32JCaO.js";import"./log-out-w_w4JiL9.js";import"./circle-check-3oL5qPoD.js";import"./clock-oONHVo3g.js";import"./middleware-3xuusGPK.js";import"./chevron-left-qkCXADZ_.js";const{expect:c,fn:n,within:h}=__STORYBOOK_MODULE_TEST__,nt={title:"Shells/desktop/DesktopLayout",component:m,parameters:{layout:"fullscreen"},args:{sidebar:t.jsx(g,{...T}),sidebarOpen:!0,onToggleSidebar:n(),onBack:n(),onForward:n(),children:null},render:function(e){const[d,l]=S.useState(e.sidebarOpen);return t.jsx(m,{...e,sidebarOpen:d,onToggleSidebar:()=>l(u=>!u),children:t.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},o={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},a={decorators:[r=>t.jsx(x,{dir:"rtl",children:t.jsx("div",{dir:"rtl",children:t.jsx(r,{})})})]},p="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",s={args:{title:p},decorators:[r=>t.jsx("div",{className:"w-[720px]",children:t.jsx(r,{})})],play:async({canvasElement:r})=>{const e=h(r).getByText(p);await c(e.scrollWidth).toBeGreaterThan(e.clientWidth),await c(e).toHaveAttribute("title",p)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
