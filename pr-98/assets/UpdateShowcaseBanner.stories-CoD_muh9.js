import{j as e,r as b}from"./iframe-i83ssKp3.js";import{A as g}from"./AppLayout-CWOzIJ3s.js";import"./index-Bgc4ZI2J.js";import"./api-context-zQ37b8xF.js";import{R as h,S as f}from"./SidebarContent-Dho2vS_-.js";import"./themeStore-CR9SvUvf.js";import{u as x}from"./messages-NAkZ7td5.js";import{c as v}from"./utils-DFkqoX9a.js";import{c as y}from"./createLucideIcon-8dk4PxVr.js";import{X as j}from"./x-DtNyMozT.js";import"./preload-helper-PPVm8Dsz.js";import"./overlay-panel-B76ma_hR.js";import"./index-BawnHFRL.js";import"./index-Wcj-K1qc.js";import"./index-Db_bJotD.js";import"./index-Da46Xk06.js";import"./index-CslQAsRk.js";import"./index-CFEfdO-C.js";import"./index-Badf2zA1.js";import"./useMediaQuery-CCI1RJy9.js";import"./book-open-Bq-XODal.js";import"./index-BQcQER81.js";import"./dropdown-menu-DUfYUQWp.js";import"./index-D0eMWbde.js";import"./index-BCZ28nC2.js";import"./index-BTw6uttj.js";import"./chevron-right-DgYcHEwI.js";import"./check-CB5AQe-i.js";import"./editable-chat-list-gxLzhzD9.js";import"./button-Wsm4wxlm.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./dialog-BeDq_aKl.js";import"./content-locale-C0J9oarp.js";import"./plus-BvzwnWwJ.js";import"./circle-user-EFiyBsig.js";import"./chevron-down-CISikXsS.js";import"./settings-BKIZ-ezX.js";import"./sun-D52XYFQL.js";import"./log-out-B6sxLOGG.js";import"./circle-check-BuFAaxKh.js";import"./clock-DkPaM6wL.js";import"./middleware-3xuusGPK.js";const w=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],k=y("arrow-right",w);function c({title:r,onOpen:l,onDismiss:p}){const t=x();return e.jsxs("div",{className:v("group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-[calc(1rem+env(safe-area-inset-left))] z-40 w-[min(256px,calc(100vw-2rem))] animate-in fade-in slide-in-from-bottom-[calc(100%+2.5rem)] duration-[450ms] delay-[600ms] ease-[cubic-bezier(0.2,0.9,0.3,1.15)] motion-reduce:animate-none","fill-mode-backwards","lg:bottom-[4.25rem]"),children:[e.jsxs("button",{type:"button",onClick:l,"aria-label":`${t("changelog_showcase_banner_open")}: ${r}`,className:"flex w-full items-center gap-2.5 rounded-xl border border-border bg-background py-2.5 pl-3 pr-2.5 text-left shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",children:[e.jsx(h,{className:"size-4 shrink-0 text-accent",fill:"currentColor",stroke:"var(--background)",strokeWidth:1.5,"aria-hidden":"true",children:e.jsx("path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",fill:"currentColor",stroke:"none"})}),e.jsxs("span",{className:"min-w-0 flex-1",children:[e.jsx("span",{className:"block text-sm font-semibold leading-normal text-foreground",children:t("changelog_showcase_banner_heading")}),e.jsx("span",{className:"line-clamp-2 text-xs leading-normal text-secondary-foreground",children:r})]}),e.jsx(k,{className:"size-4 shrink-0 text-muted-foreground"})]}),e.jsx("span",{"aria-hidden":!0,className:"pulse-accent-border pointer-events-none absolute inset-0 rounded-xl border border-transparent"}),e.jsx("button",{type:"button","data-slot":"showcase-dismiss",onClick:p,"aria-label":t("changelog_showcase_banner_dismiss"),className:"tap-target absolute -right-[18px] -top-[18px] flex items-center justify-center rounded-full opacity-0 transition-opacity focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring group-hover:opacity-100 lg:-right-1.5 lg:-top-1.5 [@media(hover:none)]:opacity-100",children:e.jsx("span",{className:"flex size-5 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-colors group-hover:text-foreground",children:e.jsx(j,{className:"size-3"})})})]})}const d="PDF教材内のリンクをクリックして開けるようになりました",m="演習ノートブックをGoogle Colabで開いて実行できるようになりました";function n({title:r,sidebarOpen:l}){const[p,t]=b.useState(!1);return e.jsxs(g,{sidebarOpen:l,onToggleSidebar:()=>{},renderHomeLink:u=>e.jsx("a",{href:"/",...u}),sidebar:e.jsx(f,{courses:[{slug:"llm-2026s",title:"LLM講座 2026 Spring",lectures:[{slug:"lecture-01",title:"第1回: LLMの概要と歴史"},{slug:"lecture-02",title:"第2回: Transformer アーキテクチャ"}]}],activeCourseSlug:"llm-2026s",recentChats:[{id:"1",title:"Attention機構の直感的な理解"},{id:"2",title:"バッチ正規化の効果"}],user:{email:"tanaka@example.com"},theme:"light"}),children:[e.jsx("div",{className:"flex h-full items-center justify-center",children:e.jsx("p",{className:"text-muted-foreground",children:"メインコンテンツ領域"})}),!p&&e.jsx(c,{title:r,onOpen:()=>{},onDismiss:()=>t(!0)})]})}const ue={title:"Components/changelog/UpdateShowcaseBanner",component:c,tags:["autodocs"],parameters:{layout:"fullscreen"}},o={globals:{viewport:{value:"desktop"}},render:()=>e.jsx(n,{title:d,sidebarOpen:!0})},s={globals:{viewport:{value:"desktop"}},render:()=>e.jsx(n,{title:d,sidebarOpen:!0}),decorators:[r=>e.jsxs(e.Fragment,{children:[e.jsx("style",{children:'[data-slot="showcase-dismiss"] { opacity: 1 }'}),e.jsx(r,{})]})]},i={globals:{viewport:{value:"desktop"}},render:()=>e.jsx(n,{title:m,sidebarOpen:!0})},a={globals:{viewport:{value:"iphonePro"}},render:()=>e.jsx(n,{title:m,sidebarOpen:!1})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  render: () => <AppWithBanner title={SHORT_TITLE} sidebarOpen={true} />
}`,...o.parameters?.docs?.source},description:{story:"デスクトップのアプリ上に重なり、背後も操作できる通常状態",...o.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  render: () => <AppWithBanner title={SHORT_TITLE} sidebarOpen={true} />,
  decorators: [Story => <>
        {/* CSS の :hover は play 関数から作れないので、この story では出しっぱなしにする */}
        <style>{\`[data-slot="showcase-dismiss"] { opacity: 1 }\`}</style>
        <Story />
      </>]
}`,...s.parameters?.docs?.source},description:{story:"閉じる ✕ が出た状態。普段はカーソルを乗せたときだけ現れ、タッチ端末では常に出る",...s.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  render: () => <AppWithBanner title={LONG_TITLE} sidebarOpen={true} />
}`,...i.parameters?.docs?.source},description:{story:"題名が 2 行に収まらない場合。超える分は省略記号で切る",...i.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  // サイドバーを開くと \`UpdateShowcase\` 側でバナーが隠れるため、閉じた状態で描画する
  globals: {
    viewport: {
      value: 'iphonePro'
    }
  },
  render: () => <AppWithBanner title={LONG_TITLE} sidebarOpen={false} />
}`,...a.parameters?.docs?.source},description:{story:"スマートフォン幅では画面左下に出て、画面幅から左右 16px を引いた幅まで縮む",...a.parameters?.docs?.description}}};const be=["InApp","Dismissible","LongTitle","Mobile"];export{s as Dismissible,o as InApp,i as LongTitle,a as Mobile,be as __namedExportsOrder,ue as default};
