import{r as j,j as e}from"./iframe-D4esBrP6.js";import{P as w,a as E,b as B,c as M}from"./prompt-input-f5UsxhuK.js";import{a as P,C as D}from"./chat-suggestion-If6j2l_N.js";import{c as F}from"./utils-DFkqoX9a.js";import{u as v}from"./messages-CgXvzkt-.js";import{g as R}from"./content-locale-CeAjyRKc.js";import{S as I}from"./schedule-timeline-D_ve1WnO.js";import{A as K}from"./arrow-up-ECOzOka-.js";import{C as Y}from"./chevron-right-Cv2CQAOr.js";import{A as W}from"./AppLayout-Dv32FCcy.js";import"./index-D-xabJMa.js";import"./api-context-0Ts12BmX.js";import{S as q}from"./SidebarContent-D6qXZ2IZ.js";import"./themeStore-vup6HBdJ.js";import{m as z}from"./mock-sidebar-data-DaIFAksF.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BjopMpii.js";import"./index-rK53Agc3.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./popover-CmtSoph2.js";import"./index-DW1VGPwX.js";import"./index-DF9zstAl.js";import"./index-BgtONXyl.js";import"./index-Da2xsgK7.js";import"./index-1iffYSgr.js";import"./index-CDn3cvVp.js";import"./index-Lk9JWtHV.js";import"./createLucideIcon-DWC-yVsZ.js";import"./search-Dx41tCWV.js";import"./file-text-zE-_grxQ.js";import"./check-C8mrG9nO.js";import"./x-BGiSmLNE.js";import"./date-DaHr9FbJ.js";import"./circle-KSnmz_dB.js";import"./clock-oONHVo3g.js";import"./overlay-panel-CBCdY4cV.js";import"./index-Cb6E39yh.js";import"./useMediaQuery-pK-bYXeL.js";import"./book-open-BJREtxXo.js";import"./index-BfP618pn.js";import"./dropdown-menu-CMVFvklF.js";import"./index-DboZQi_9.js";import"./editable-chat-list-BS9rPjD9.js";import"./dialog-D8cIHVzj.js";import"./plus-BTEOhc1j.js";import"./circle-user-C-Y-EHmB.js";import"./chevron-down-CMylZQzN.js";import"./settings-CQfzuXg9.js";import"./sun-CU32JCaO.js";import"./log-out-w_w4JiL9.js";import"./circle-check-3oL5qPoD.js";import"./middleware-3xuusGPK.js";function b({courses:r,onCourseClick:o}){const l=v();return e.jsx("div",{className:"divide-y divide-border rounded-xl border border-border bg-card/80 backdrop-blur-sm",children:r.map(s=>e.jsxs("button",{onClick:()=>o?.(s.courseSlug),className:"flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-muted/80 first:rounded-t-xl last:rounded-b-xl",children:[e.jsx("span",{className:"text-sm font-medium text-foreground",...R(s.courseTitleLocale),children:s.courseTitle}),e.jsx("span",{className:"text-xs text-muted-foreground",children:l("home_courses_lecture_total",{count:s.totalLectures})})]},s.courseSlug))})}function H({greeting:r,placeholder:o,promptSuggestions:l=[],courseSchedules:s=[],today:C,onSubmit:S,onPromptSuggestionClick:N,onLectureClick:_,onCourseClick:f}){const[d,k]=j.useState(!1),x=s.filter(t=>!t.closed),L=s.filter(t=>t.closed),n=v(),O=o??n("home_prompt_placeholder"),p=[];for(const t of x)t.pastLecture?.scheduledAt&&p.push({slug:t.pastLecture.slug,courseSlug:t.courseSlug,title:t.pastLecture.title,courseTitle:t.courseTitle,courseTitleLocale:t.courseTitleLocale,titleLocale:t.pastLecture.titleLocale,scheduledAt:t.pastLecture.scheduledAt}),t.nextLecture?.scheduledAt&&p.push({slug:t.nextLecture.slug,courseSlug:t.courseSlug,title:t.nextLecture.title,courseTitle:t.courseTitle,courseTitleLocale:t.courseTitleLocale,titleLocale:t.nextLecture.titleLocale,scheduledAt:t.nextLecture.scheduledAt});return e.jsxs("div",{className:"relative flex h-full flex-col overflow-y-auto px-6",children:[e.jsx("div",{className:"shrink-0 basis-[12vh] lg:basis-[30vh]"}),e.jsxs("div",{className:"relative z-10 mx-auto w-full max-w-2xl space-y-8",children:[e.jsx("div",{className:"space-y-3 text-center",children:e.jsx("h1",{className:"text-2xl font-medium tracking-tight text-foreground",children:r})}),e.jsxs("div",{className:"space-y-4",children:[l.length>0&&e.jsx(P,{className:"justify-center",children:l.map(t=>e.jsx(D,{onClick:()=>N?.(t),children:t},t))}),e.jsxs(w,{onSubmit:t=>{t.preventDefault();const T=t.currentTarget.querySelector("textarea");T?.value&&S&&S(T.value)},children:[e.jsx(E,{placeholder:O}),e.jsx(B,{children:e.jsxs(M,{children:[e.jsx(K,{className:"size-4"}),e.jsx("span",{className:"sr-only",children:n("common_send")})]})})]})]}),x.length>0&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-medium text-muted-foreground",children:n("home_courses_heading")}),e.jsx(b,{courses:x,onCourseClick:f})]}),p.length>0&&e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-medium text-muted-foreground",children:n("home_schedule_heading")}),e.jsx(I,{entries:p,today:C,onLectureClick:_})]})]}),L.length>0&&e.jsxs("div",{children:[e.jsxs("button",{onClick:()=>k(!d),"aria-expanded":d,className:"mb-2 flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",children:[e.jsx(Y,{className:F("size-3 transition-transform",d&&"rotate-90")}),n("home_closed_courses_heading")]}),d&&e.jsx(b,{courses:L,onCourseClick:f})]})]}),e.jsx("div",{className:"shrink-0 basis-8"})]})}const{expect:y,userEvent:U}=__STORYBOOK_MODULE_TEST__,Qe={title:"Screens/HomeScreen",component:H,tags:["autodocs"],parameters:{layout:"fullscreen"},decorators:[r=>{const[o,l]=j.useState(!0);return e.jsx(W,{sidebarOpen:o,onToggleSidebar:()=>l(!o),sidebar:e.jsx(q,{...z}),children:e.jsx(r,{})})}]},g=new Date("2026-04-18T12:00:00+09:00"),h=["今日のおすすめ学習は？","Transformerの概要を教えて","前回の続きから"],A=[{courseSlug:"llm-2026s",courseTitle:"LLM講座 2026 Spring",totalLectures:5,pastLecture:{slug:"lecture-02",title:"第2回 Transformer アーキテクチャ",scheduledAt:"2026-04-15T10:00:00+09:00"},nextLecture:{slug:"lecture-03",title:"第3回 ファインチューニングと RLHF",scheduledAt:"2026-04-22T10:00:00+09:00"}},{courseSlug:"dl-2026s",courseTitle:"深層学習 応用講座 2026 Spring",totalLectures:2,pastLecture:{slug:"lecture-01",title:"第1回 CNN の復習",scheduledAt:"2026-04-15T13:00:00+09:00"},nextLecture:{slug:"lecture-02",title:"第2回 GAN と生成モデル",scheduledAt:"2026-04-22T13:00:00+09:00"}},{courseSlug:"ml-intro",courseTitle:"機械学習入門 2026",totalLectures:1}],c={args:{greeting:"何について学びますか？",promptSuggestions:h,courseSchedules:A,today:g}},a={args:{greeting:"何について学びますか？",promptSuggestions:h,today:g,courseSchedules:[{courseSlug:"llm-2026s",courseTitle:"LLM講座 2026 Spring",totalLectures:5,nextLecture:{slug:"lecture-01",title:"第1回 大規模言語モデルの基礎",scheduledAt:"2026-04-08T10:00:00+09:00"}}]}},i={args:{greeting:"何について学びますか？",courseSchedules:[]}},u={globals:{viewport:{value:"desktop"}},args:{greeting:"何について学びますか？",promptSuggestions:h,today:g,courseSchedules:[...A,{courseSlug:"nlp-2025f",courseTitle:"自然言語処理 2025 Fall",totalLectures:8,closed:!0}]},play:async({canvas:r})=>{await y(r.queryByRole("button",{name:/自然言語処理 2025 Fall/})).toBeNull(),await U.click(r.getByRole("button",{name:/提供終了したコース/})),await y(r.getByRole("button",{name:/自然言語処理 2025 Fall/})).toBeVisible()}},m={globals:{locale:"en"},args:{greeting:"What would you like to learn?",today:g,courseSchedules:[{courseSlug:"llm-2026s",courseTitle:"Quri: مقدمة في النماذج اللغوية",courseTitleLocale:"ar",totalLectures:1,nextLecture:{slug:"lecture-01",title:"https://example.com — هندسة بنية المحول",titleLocale:"ar",scheduledAt:"2026-04-22T10:00:00+09:00"}},{courseSlug:"ml-intro",courseTitle:"Intro to Machine Learning 2026",courseTitleLocale:"en",totalLectures:1}]}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    greeting: '何について学びますか？',
    promptSuggestions: mockPromptSuggestions,
    courseSchedules: mockCourseSchedules,
    today: MOCK_TODAY
  }
}`,...c.parameters?.docs?.source},description:{story:"講義スケジュールあり（複数コース）",...c.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    greeting: '何について学びますか？',
    promptSuggestions: mockPromptSuggestions,
    today: MOCK_TODAY,
    courseSchedules: [{
      courseSlug: 'llm-2026s',
      courseTitle: 'LLM講座 2026 Spring',
      totalLectures: 5,
      nextLecture: {
        slug: 'lecture-01',
        title: '第1回 大規模言語モデルの基礎',
        scheduledAt: '2026-04-08T10:00:00+09:00'
      }
    }]
  }
}`,...a.parameters?.docs?.source},description:{story:"次回講義のみ（まだ講義が開始されていないコース）",...a.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    greeting: '何について学びますか？',
    courseSchedules: []
  }
}`,...i.parameters?.docs?.source},description:{story:"コースなし（新規ユーザー等）",...i.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  args: {
    greeting: '何について学びますか？',
    promptSuggestions: mockPromptSuggestions,
    today: MOCK_TODAY,
    courseSchedules: [...mockCourseSchedules, {
      courseSlug: 'nlp-2025f',
      courseTitle: '自然言語処理 2025 Fall',
      totalLectures: 8,
      closed: true
    }]
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.queryByRole('button', {
      name: /自然言語処理 2025 Fall/
    })).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: /提供終了したコース/
    }));
    await expect(canvas.getByRole('button', {
      name: /自然言語処理 2025 Fall/
    })).toBeVisible();
  }
}`,...u.parameters?.docs?.source},description:{story:"提供終了したコースあり。通常の一覧には出ず、折りたたみ領域から開ける（既定は閉）",...u.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  globals: {
    locale: 'en'
  },
  args: {
    greeting: 'What would you like to learn?',
    today: MOCK_TODAY,
    courseSchedules: [{
      courseSlug: 'llm-2026s',
      courseTitle: 'Quri: مقدمة في النماذج اللغوية',
      courseTitleLocale: 'ar',
      totalLectures: 1,
      nextLecture: {
        slug: 'lecture-01',
        title: 'https://example.com — هندسة بنية المحول',
        titleLocale: 'ar',
        scheduledAt: '2026-04-22T10:00:00+09:00'
      }
    }, {
      courseSlug: 'ml-intro',
      courseTitle: 'Intro to Machine Learning 2026',
      courseTitleLocale: 'en',
      totalLectures: 1
    }]
  }
}`,...m.parameters?.docs?.source},description:{story:"UI が英語でも、コースと講義の本文は選択された翻訳の言語で表示される。",...m.parameters?.docs?.description}}};const Ve=["Default","NextOnly","NoCourses","WithClosedCourse","ArabicContentAndEnglishFallback"];export{m as ArabicContentAndEnglishFallback,c as Default,a as NextOnly,i as NoCourses,u as WithClosedCourse,Ve as __namedExportsOrder,Qe as default};
