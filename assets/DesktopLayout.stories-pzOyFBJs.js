import{j as e,P as v,r as j}from"./iframe-CuJFKdF_.js";import{m as T}from"./mock-sidebar-data-BfMJ11dv.js";import"./index-Dy_4gmjC.js";import"./api-context-BYlG1S6M.js";import{a as S,P as N,S as y}from"./SidebarContent-Bvu7TiXE.js";import"./themeStore-nmbHdt9S.js";import{u as _}from"./messages-DdaKpsmQ.js";import{C as w}from"./chevron-left-etDjG7vY.js";import{C as L}from"./chevron-right-DshOQZw_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BaJaMlkh.js";import"./createLucideIcon-DMjqRzBL.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./dropdown-menu-9M9aKjAv.js";import"./index-Rnhwzfu1.js";import"./index-B1Y2486l.js";import"./index-BUIuzE2N.js";import"./index-ChlTykh0.js";import"./index-CLAEIIhT.js";import"./index-Dr9qqJ26.js";import"./editable-chat-list-DPRoF3V0.js";import"./button-DiedEUXl.js";import"./index-BP1BFjtu.js";import"./dialog-M57Ad3y3.js";import"./index-lB02Cpy8.js";import"./x-j5zohSvO.js";import"./content-locale-Cd02bUvS.js";import"./plus-owqwPmb-.js";import"./log-out-BrTOyy6q.js";import"./chevron-down-IPM_jTo6.js";import"./settings-Bt4r0yOW.js";import"./circle-check-DjgBQVPZ.js";import"./clock-zc08rZfN.js";import"./middleware-3xuusGPK.js";const m="rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground [-webkit-app-region:no-drag]";function b({sidebarOpen:r,onToggleSidebar:t,onBack:c,onForward:d,title:o,sidebar:f,aside:u,children:g}){const a=_();return e.jsxs("div",{className:"flex h-dvh flex-col",children:[e.jsxs("header",{className:"flex h-10 shrink-0 items-center gap-1 border-b border-border pl-20 pr-3 [-webkit-app-region:drag]",children:[e.jsx("button",{type:"button",onClick:t,className:m,"aria-label":a(r?"nav_sidebar_close":"nav_sidebar_open"),children:r?e.jsx(S,{className:"size-4 rtl:-scale-x-100"}):e.jsx(N,{className:"size-4 rtl:-scale-x-100"})}),e.jsx("button",{type:"button",onClick:c,className:m,"aria-label":a("nav_back"),children:e.jsx(w,{className:"size-4 rtl:-scale-x-100"})}),e.jsx("button",{type:"button",onClick:d,className:m,"aria-label":a("nav_forward"),children:e.jsx(L,{className:"size-4 rtl:-scale-x-100"})}),o&&e.jsx("span",{className:"min-w-0 truncate ps-2 text-sm font-medium text-foreground",title:o,children:o})]}),e.jsxs("div",{className:"flex min-h-0 flex-1",children:[r&&e.jsx("aside",{className:"flex w-72 shrink-0 flex-col border-e border-border bg-background",children:f}),e.jsx("main",{tabIndex:-1,className:"flex-1 overflow-y-auto outline-none",children:g}),u&&e.jsx("aside",{"aria-label":a("nav_aside"),className:"flex w-[45%] min-w-80 max-w-[960px] shrink-0 flex-col border-s border-border bg-background",children:u})]})]})}const{expect:h,fn:p,within:k}=__STORYBOOK_MODULE_TEST__,de={title:"Shells/desktop/DesktopLayout",component:b,parameters:{layout:"fullscreen"},args:{sidebar:e.jsx(y,{...T}),sidebarOpen:!0,onToggleSidebar:p(),onBack:p(),onForward:p(),children:null},render:function(t){const[c,d]=j.useState(t.sidebarOpen);return e.jsx(b,{...t,sidebarOpen:c,onToggleSidebar:()=>d(o=>!o),children:e.jsx("div",{className:"p-8 text-sm text-muted-foreground",children:"本文"})})}},s={args:{title:"Attention機構の直感的な理解"}},i={args:{sidebarOpen:!1}},n={decorators:[r=>e.jsx(v,{dir:"rtl",children:e.jsx("div",{dir:"rtl",children:e.jsx(r,{})})})]},x="Transformer の Self-Attention で、Query・Key・Value の行列をどう計算し、スケーリングとソフトマックスを経て出力を得るかを、具体的な数値の例で一つずつ確かめたい",l={args:{title:x},decorators:[r=>e.jsx("div",{className:"w-[720px]",children:e.jsx(r,{})})],play:async({canvasElement:r})=>{const t=k(r).getByText(x);await h(t.scrollWidth).toBeGreaterThan(t.clientWidth),await h(t).toHaveAttribute("title",x)}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Attention機構の直感的な理解'
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    sidebarOpen: false
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <DirectionProvider dir="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>]
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};const me=["SidebarOpen","SidebarClosed","RightToLeft","LongTitle"];export{l as LongTitle,n as RightToLeft,i as SidebarClosed,s as SidebarOpen,me as __namedExportsOrder,de as default};
