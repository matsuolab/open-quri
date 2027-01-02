import{u as F,j as e,r as B}from"./iframe-D4esBrP6.js";import{u as N}from"./messages-CgXvzkt-.js";import{g as A}from"./content-locale-CeAjyRKc.js";import"./instructorQuestionCoachmarkStore-BfBJpJqE.js";import"./api-context-0Ts12BmX.js";import"./platform-uqc-XGpr.js";import"./chat-markdown-CfHh84WF.js";import"./prompt-input-f5UsxhuK.js";import{C as H}from"./chat-history-list-CrzVIRo6.js";import{C as G,m as R}from"./material-grid-columns-BCawLtqW.js";import"./react-error-boundary-C51nS_2S.js";import"./api-CI-mV9Kf.js";import{B as $}from"./badge-BMImi3EN.js";import{f as z}from"./date-DaHr9FbJ.js";import{c as q}from"./createLucideIcon-DWC-yVsZ.js";import{M as Q,a as Y}from"./material-list-card-fNpRX0Ig.js";import{I as K}from"./info-DwRGs0z7.js";import{A as J}from"./AppLayout-Dv32FCcy.js";import"./index-D-xabJMa.js";import{S as V}from"./SidebarContent-D6qXZ2IZ.js";import"./themeStore-vup6HBdJ.js";import{m as X,l as v}from"./material-card-story-data-BUs8Yd5E.js";import{m as Z}from"./mock-sidebar-data-DaIFAksF.js";import{r as ee}from"./rename-first-chat-CW12ubiW.js";import"./preload-helper-PPVm8Dsz.js";import"./middleware-3xuusGPK.js";import"./code-block-BNRFAJNx.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./check-C8mrG9nO.js";import"./copy-BlxLG9qb.js";import"./button-BjopMpii.js";import"./index-rK53Agc3.js";import"./index-BP1BFjtu.js";import"./popover-CmtSoph2.js";import"./index-DW1VGPwX.js";import"./index-DF9zstAl.js";import"./index-BgtONXyl.js";import"./index-Da2xsgK7.js";import"./index-1iffYSgr.js";import"./index-CDn3cvVp.js";import"./index-Lk9JWtHV.js";import"./search-Dx41tCWV.js";import"./file-text-zE-_grxQ.js";import"./x-BGiSmLNE.js";import"./editable-chat-list-BS9rPjD9.js";import"./dropdown-menu-CMVFvklF.js";import"./index-DboZQi_9.js";import"./chevron-right-Cv2CQAOr.js";import"./dialog-D8cIHVzj.js";import"./index-Cb6E39yh.js";import"./chat-suggestion-If6j2l_N.js";import"./arrow-up-ECOzOka-.js";import"./index-hNU1DSyb.js";import"./external-link-D5_jtI4x.js";import"./overlay-panel-CBCdY4cV.js";import"./useMediaQuery-pK-bYXeL.js";import"./book-open-BJREtxXo.js";import"./index-BfP618pn.js";import"./plus-BTEOhc1j.js";import"./circle-user-C-Y-EHmB.js";import"./chevron-down-CMylZQzN.js";import"./settings-CQfzuXg9.js";import"./sun-CU32JCaO.js";import"./log-out-w_w4JiL9.js";import"./circle-check-3oL5qPoD.js";import"./clock-oONHVo3g.js";import"./tooltip-DyE01Z9q.js";import"./circle-alert-Zg0qwdST.js";const te=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],re=q("calendar",te);function ae({lectures:t,nextSlug:r,onLectureClick:s}){const o=N(),c=F(a=>a.locale);return t.length===0?null:e.jsx("div",{className:"grid grid-cols-[auto_1fr_auto] divide-y divide-border rounded-xl border border-border bg-card/80 backdrop-blur-sm",children:t.map(a=>{const C=a.slug===r?o("course_lecture_next_badge"):void 0,n=a.scheduledAt?z(a.scheduledAt,c):null;return e.jsxs("button",{onClick:()=>s?.(a),className:"col-span-3 grid cursor-pointer grid-cols-subgrid items-center gap-5 px-4 py-3 text-start transition-colors hover:bg-muted/80 first:rounded-t-xl last:rounded-b-xl",children:[n?e.jsxs("span",{className:"flex items-center gap-1 whitespace-nowrap text-xs tabular-nums text-foreground/70",children:[e.jsx(re,{className:"size-3"}),e.jsx("span",{children:n.date}),e.jsx("span",{children:n.time})]}):e.jsx("span",{className:"text-xs text-muted-foreground/50",children:o("course_lecture_date_unknown")}),e.jsx("span",{className:"min-w-0 truncate text-sm font-medium text-foreground",...A(a.titleLocale),children:a.title}),C?e.jsx($,{variant:"muted",children:C}):e.jsx("span",{})]},a.slug)})})}function E(t){const{title:r,closed:s=!1,placeholder:o,lectures:c=[],nextLectureSlug:a,chats:C=[],materials:n=[],onChatClick:W,onRenameChat:U,onLectureClick:I,onMaterialClick:_,onLinkMaterialClick:P,onThumbnailError:O,materialCardLayout:w=!1}=t,i=N(),D=o??i("course_prompt_placeholder");return e.jsxs("div",{className:"relative flex h-full flex-col overflow-y-auto px-6",children:[e.jsx("div",{className:"shrink-0 basis-[8vh] lg:basis-[20vh]"}),e.jsxs("div",{className:"relative z-10 mx-auto w-full max-w-2xl space-y-8 sm:max-w-3xl",children:[e.jsxs("div",{className:"space-y-1 text-center",children:[e.jsx("p",{className:"text-xs font-medium text-muted-foreground",children:i("course_label")}),e.jsx("h1",{className:"text-2xl font-medium tracking-tight text-foreground",...A(t.titleLocale),children:r})]}),s&&e.jsxs("div",{role:"status",className:"flex items-start gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground",children:[e.jsx(K,{className:"mt-0.5 size-4 shrink-0 text-muted-foreground","aria-hidden":"true"}),e.jsx("p",{children:i("course_closed_notice")})]}),e.jsx(G,{placeholder:D,submitLabel:i("common_send"),promptSuggestions:t.promptSuggestions,attachedContexts:t.attachedContexts,availableContexts:t.availableContexts,onAttachContext:t.onAttachContext,onDetachContext:t.onDetachContext,onSubmit:t.onSubmit,onPromptSuggestionClick:t.onPromptSuggestionClick}),c.length>0&&e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-medium text-muted-foreground",children:i("course_lecture_schedule_heading")}),e.jsx(ae,{lectures:c,nextSlug:a,onLectureClick:I})]}),(n.length>0||s)&&e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-medium text-muted-foreground",children:i("course_materials_heading")}),n.length===0&&e.jsx("p",{className:"text-sm text-muted-foreground",children:i("course_materials_closed_empty")}),e.jsx(Q,{materialCardLayout:w,children:n.map(k=>e.jsx(Y,{material:k,materialCardLayout:w,onMaterialClick:_?()=>_(k):void 0,onLinkClick:()=>P?.(k),onThumbnailError:O},k.id))})]}),e.jsx(H,{heading:i("course_recent_chats_heading"),chats:C,onChatClick:W,onRenameChat:U})]}),e.jsx("div",{className:"shrink-0 basis-8"})]})}const{expect:d,fn:se,userEvent:oe}=__STORYBOOK_MODULE_TEST__,kt={title:"Screens/CourseScreen",component:E,tags:["autodocs"],parameters:{layout:"fullscreen"},args:{onMaterialClick:se()},decorators:[t=>{const[r,s]=B.useState(!0);return e.jsx(J,{sidebarOpen:r,onToggleSidebar:()=>s(!r),sidebar:e.jsx(V,{...Z}),activeCourseSlug:"llm-2026s",children:e.jsx(t,{})})}]},S=[{slug:"lecture-01",title:"第1回 大規模言語モデルの基礎",scheduledAt:"2026-04-08T10:00:00+09:00"},{slug:"lecture-02",title:"第2回 Transformer アーキテクチャ",scheduledAt:"2026-04-15T10:00:00+09:00"},{slug:"lecture-03",title:"第3回 ファインチューニングと RLHF",scheduledAt:"2026-04-22T10:00:00+09:00"},{slug:"lecture-04",title:"第4回 プロンプトエンジニアリング",scheduledAt:"2026-05-06T10:00:00+09:00"},{slug:"lecture-05",title:"第5回 RAG と応用"}],M=[{id:"2",title:"Attention機構の直感的な理解"},{id:"3",title:"バッチ正規化の効果について"}],l=[{id:"cmat-1",title:"コースシラバス",documentType:"file",fileType:"pdf",thumbnailUrl:X,description:"PDF · 3ページ",externalUrl:null,isIndexingSkipped:!1},{id:"cmat-2",title:"参考文献リスト",documentType:"link",fileType:null,thumbnailUrl:null,description:"外部リンク",externalUrl:"https://example.com/references",isIndexingSkipped:!1},{id:"cmat-3",title:"環境構築ガイド",documentType:"file",fileType:"pdf",thumbnailUrl:null,description:"PDF · 8ページ",externalUrl:null,isIndexingSkipped:!1}],T=[...l,{id:"cmat-4",title:"関連 YouTube 動画",documentType:"link",fileType:null,thumbnailUrl:null,description:"外部リンク",externalUrl:"https://www.youtube.com/watch?v=example",isIndexingSkipped:!0}],j=["このコースの概要を教えて","シラバスを要約して","次に何を学ぶべき？"],p={globals:{viewport:{value:"desktop"}},args:{title:"LLM講座 2026 Spring",lectures:S,nextLectureSlug:"lecture-03",chats:M,materials:l,promptSuggestions:j},play:async({args:t,canvas:r})=>{await oe.click(r.getByRole("button",{name:/コースシラバス/})),await d(t.onMaterialClick).toHaveBeenCalledWith(d.objectContaining({id:"cmat-1",documentType:"file"})),await d(R(r.getByText("コースシラバス"),r.getByText("参考文献リスト"))).toBe(2)}},u={args:{title:"LLM講座 2026 Spring",lectures:S,nextLectureSlug:"lecture-03"}},g={args:{title:"LLM講座 2026 Spring",closed:!0,lectures:S,chats:M,materials:[]}},x={args:{title:"LLM講座 2026 Spring"}},h={args:{title:"LLM講座 2026 Spring",lectures:S,nextLectureSlug:"lecture-03",chats:M,materials:T,promptSuggestions:j}};function ie(){const[t,r]=B.useState(M);return e.jsx(E,{title:"LLM講座 2026 Spring",lectures:S,nextLectureSlug:"lecture-03",promptSuggestions:j,chats:t,onRenameChat:(s,o)=>r(c=>c.map(a=>a.id===s.id?{...a,title:o}:a))})}const b={globals:{viewport:{value:"desktop"}},render:()=>e.jsx(ie,{}),play:ee},L={args:{title:"LLM講座 2026 Spring",materials:[l[0],l[0],T.at(-1)].map((t,r)=>({...t,id:`long-${r}`,title:v[r]})),materialCardLayout:!0},play:async({canvas:t})=>{await d(R(t.getByText(v[0]),t.getByText(v[1]))).toBe(3)}},m={args:{title:"LLM講座 2026 Spring",materials:[l[0],{...l[0],id:"skipped-pdf",isIndexingSkipped:!0},T.at(-1)],materialCardLayout:!0}},f={args:{...m.args,materials:[!1,!0].map((t,r)=>({...l[0],id:`no-metadata-${r}`,fileType:null,thumbnailUrl:null,description:void 0,isIndexingSkipped:t}))},play:async({canvasElement:t})=>{const r=Array.from(t.querySelectorAll("[data-card-body]"));await d(r).toHaveLength(2);const s=r.map(o=>o.lastElementChild.getBoundingClientRect().top-o.getBoundingClientRect().top);await d(s[1]).toBeCloseTo(s[0],1)}},y={globals:{locale:"en"},args:{title:"Quri: مقدمة في النماذج اللغوية",titleLocale:"ar",lectures:[{slug:"lecture-01",title:"Lecture 1: Fundamentals of Large Language Models",titleLocale:"en"}]}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  args: {
    title: 'LLM講座 2026 Spring',
    lectures: mockLectures,
    nextLectureSlug: 'lecture-03',
    chats: mockChats,
    materials: mockMaterials,
    promptSuggestions: mockPromptSuggestions
  },
  play: async ({
    args,
    canvas
  }) => {
    // ファイル教材カードが button として描画され、クリックで教材ごと親へ通知される
    await userEvent.click(canvas.getByRole('button', {
      name: /コースシラバス/
    }));
    await expect(args.onMaterialClick).toHaveBeenCalledWith(expect.objectContaining({
      id: 'cmat-1',
      documentType: 'file'
    }));
    await expect(materialGridColumns(canvas.getByText('コースシラバス'), canvas.getByText('参考文献リスト'))).toBe(2);
  }
}`,...p.parameters?.docs?.source},description:{story:"標準表示（講義スケジュール + 資料 + チャット履歴）",...p.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'LLM講座 2026 Spring',
    lectures: mockLectures,
    nextLectureSlug: 'lecture-03'
  }
}`,...u.parameters?.docs?.source},description:{story:"講義スケジュールのみ（資料・チャットなし）",...u.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'LLM講座 2026 Spring',
    closed: true,
    lectures: mockLectures,
    chats: mockChats,
    materials: []
  }
}`,...g.parameters?.docs?.source},description:{story:"提供終了したコースは情報アイコン付きの案内を本文色で出し、教材を空状態にするが、過去のチャットと講義への導線は残す",...g.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'LLM講座 2026 Spring'
  }
}`,...x.parameters?.docs?.source},description:{story:"コンテンツなし（新規コース）",...x.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'LLM講座 2026 Spring',
    lectures: mockLectures,
    nextLectureSlug: 'lecture-03',
    chats: mockChats,
    materials: mockMaterialsWithSkipped,
    promptSuggestions: mockPromptSuggestions
  }
}`,...h.parameters?.docs?.source},description:{story:"Notion 以外の外部 URL の教材はインデックス化されず、質問に対応していない旨のサブラベルが出る",...h.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  render: () => <RenameChatStory />,
  play: renameFirstChat
}`,...b.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'LLM講座 2026 Spring',
    materials: [mockMaterials[0], mockMaterials[0], mockMaterialsWithSkipped.at(-1)!].map((m, i) => ({
      ...m,
      id: \`long-\${i}\`,
      title: longMaterialTitles[i]
    })),
    materialCardLayout: true
  },
  play: async ({
    canvas
  }) => {
    await expect(materialGridColumns(canvas.getByText(longMaterialTitles[0]), canvas.getByText(longMaterialTitles[1]))).toBe(3);
  }
}`,...L.parameters?.docs?.source},description:{story:"新レイアウトでは日英混在や非常に長い教材名も、カード内で省略されてはみ出さない",...L.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'LLM講座 2026 Spring',
    materials: [mockMaterials[0], {
      ...mockMaterials[0],
      id: 'skipped-pdf',
      isIndexingSkipped: true
    }, mockMaterialsWithSkipped.at(-1)!],
    materialCardLayout: true
  }
}`,...m.parameters?.docs?.source},description:{story:"質問非対応の警告をファイル種類の左に置き、カードの高さを揃えて表示する。",...m.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...MaterialCardLayoutWithNotices.args,
    materials: [false, true].map((isIndexingSkipped, index) => ({
      ...mockMaterials[0],
      id: \`no-metadata-\${index}\`,
      fileType: null,
      thumbnailUrl: null,
      description: undefined,
      isIndexingSkipped
    }))
  },
  play: async ({
    canvasElement
  }) => {
    const cards = Array.from(canvasElement.querySelectorAll('[data-card-body]'));
    await expect(cards).toHaveLength(2);
    const offsets = cards.map(card => card.lastElementChild!.getBoundingClientRect().top - card.getBoundingClientRect().top);
    await expect(offsets[1]).toBeCloseTo(offsets[0], 1);
  }
}`,...f.parameters?.docs?.source},description:{story:"メタ情報がなくても警告の有無で表紙の開始位置を揃える。",...f.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  globals: {
    locale: 'en'
  },
  args: {
    title: 'Quri: مقدمة في النماذج اللغوية',
    titleLocale: 'ar',
    lectures: [{
      slug: 'lecture-01',
      title: 'Lecture 1: Fundamentals of Large Language Models',
      titleLocale: 'en'
    }]
  }
}`,...y.parameters?.docs?.source},description:{story:"アラビア語のコース名と英語へフォールバックした講義名は、それぞれの本文方向で表示される。",...y.parameters?.docs?.description}}};const bt=["Default","LecturesOnly","Closed","Empty","WithSkippedMaterial","RenameChat","MaterialCardLayoutLongTitles","MaterialCardLayoutWithNotices","MaterialCardLayoutWithoutMetadata","ArabicCourseWithEnglishLecture"];export{y as ArabicCourseWithEnglishLecture,g as Closed,p as Default,x as Empty,u as LecturesOnly,L as MaterialCardLayoutLongTitles,m as MaterialCardLayoutWithNotices,f as MaterialCardLayoutWithoutMetadata,b as RenameChat,h as WithSkippedMaterial,bt as __namedExportsOrder,kt as default};
