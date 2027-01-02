import{j as e,r as R,P as F}from"./iframe-D4esBrP6.js";import{A as B}from"./AppLayout-Dv32FCcy.js";import"./index-D-xabJMa.js";import"./api-context-0Ts12BmX.js";import{S as W}from"./SidebarContent-D6qXZ2IZ.js";import"./themeStore-vup6HBdJ.js";import"./preload-helper-PPVm8Dsz.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-CgXvzkt-.js";import"./overlay-panel-CBCdY4cV.js";import"./index-Cb6E39yh.js";import"./index-DW1VGPwX.js";import"./index-rK53Agc3.js";import"./index-DF9zstAl.js";import"./index-BgtONXyl.js";import"./index-Da2xsgK7.js";import"./index-1iffYSgr.js";import"./useMediaQuery-pK-bYXeL.js";import"./book-open-BJREtxXo.js";import"./createLucideIcon-DWC-yVsZ.js";import"./index-BfP618pn.js";import"./dropdown-menu-CMVFvklF.js";import"./index-DboZQi_9.js";import"./index-CDn3cvVp.js";import"./index-Lk9JWtHV.js";import"./chevron-right-Cv2CQAOr.js";import"./check-C8mrG9nO.js";import"./editable-chat-list-BS9rPjD9.js";import"./button-BjopMpii.js";import"./index-BP1BFjtu.js";import"./dialog-D8cIHVzj.js";import"./x-BGiSmLNE.js";import"./content-locale-CeAjyRKc.js";import"./plus-BTEOhc1j.js";import"./circle-user-C-Y-EHmB.js";import"./chevron-down-CMylZQzN.js";import"./settings-CQfzuXg9.js";import"./sun-CU32JCaO.js";import"./log-out-w_w4JiL9.js";import"./circle-check-3oL5qPoD.js";import"./clock-oONHVo3g.js";import"./middleware-3xuusGPK.js";const{expect:o,userEvent:n,waitFor:M,within:A}=__STORYBOOK_MODULE_TEST__,Ee={title:"Shells/web/AppLayout",component:B,tags:["autodocs"],parameters:{layout:"fullscreen"}},k=[{slug:"llm-2026s",title:"LLM講座 2026 Spring",lectures:[{slug:"lecture-01",title:"第1回: LLMの概要と歴史"},{slug:"lecture-02",title:"第2回: Transformer アーキテクチャ"},{slug:"lecture-03",title:"第3回: ニューラルネットワーク入門"}]}],_=[{id:"1",title:"Attention機構の直感的な理解"},{id:"2",title:"バッチ正規化の効果"},{id:"3",title:"確率分布の復習"}],O=[{id:"esc-1",question:"Attention機構について教えてください",status:"answered",unread:!0},{id:"esc-2",question:"誤差逆伝播の導出がよく分かりません",status:"answered",unread:!1},{id:"esc-3",question:"正則化の使い分けを知りたいです",status:"answered",unread:!1}],q={email:"tanaka@example.com"};function r({defaultOpen:t=!0,instructorQuestions:a,renameable:s=!1,courses:v=k,activeCourseSlug:E="llm-2026s",direction:C="ltr"}){const[L,j]=R.useState(t),[I,H]=R.useState(_);return e.jsx(F,{dir:C,children:e.jsx("div",{dir:C,className:"contents",children:e.jsx(B,{sidebarOpen:L,onToggleSidebar:()=>j(!L),renderHomeLink:S=>e.jsx("a",{href:"/",...S}),sidebar:e.jsx(W,{courses:v,activeCourseSlug:E,recentChats:I,onRenameChat:s?(S,Q)=>H(T=>T.map(f=>f.id===S?{...f,title:Q}:f)):void 0,instructorQuestions:a,user:q,theme:"light"}),children:e.jsx("div",{className:"flex h-full items-center justify-center",children:e.jsx("p",{className:"text-muted-foreground",children:"メインコンテンツ領域"})})})})})}const b={render:()=>e.jsx(r,{defaultOpen:!0})},i={globals:{locale:"en"},render:()=>e.jsx(r,{activeCourseSlug:"localized",courses:[{slug:"localized",title:"Quri: مقدمة في النماذج اللغوية",titleLocale:"ar",lectures:[{slug:"lecture-01",title:"2026: أساسيات النماذج اللغوية",titleLocale:"ar"}]}]})},w={render:()=>e.jsx(r,{defaultOpen:!1})},c={render:()=>e.jsx(r,{direction:"rtl"})},l={globals:{viewport:{value:"iphoneSE"}},render:()=>e.jsx(r,{direction:"rtl",defaultOpen:!1}),play:async({canvas:t,canvasElement:a})=>{const s=t.getByRole("button",{name:"メニュー"});await n.click(s);const v=A(a.ownerDocument.body);await o(v.getByRole("dialog")).toHaveAttribute("dir","rtl"),await o(v.getByRole("button",{name:"LLM講座 2026 Spring"})).toBeVisible(),await n.keyboard("{Escape}"),await o(s).toHaveFocus()}},u={globals:{viewport:{value:"iphoneSE"}},render:()=>e.jsx(r,{defaultOpen:!0})},p={render:()=>e.jsx(r,{defaultOpen:!0,instructorQuestions:O})},d={render:()=>e.jsx(r,{defaultOpen:!0,instructorQuestions:O.map(t=>({...t,unread:!1}))})},h=[...k,{slug:"nlp-2025f",title:"自然言語処理 2025 Fall",closed:!0,lectures:[{slug:"lecture-01",title:"第1回: 形態素解析"}]}],m={globals:{viewport:{value:"desktop"}},render:()=>e.jsx(r,{courses:h}),play:async({canvas:t})=>{await o(t.getByRole("button",{name:/提供終了したコース/})).toHaveAttribute("aria-expanded","false"),await o(t.queryByRole("button",{name:"自然言語処理 2025 Fall"})).toBeNull()}},g={globals:{viewport:{value:"desktop"}},render:()=>e.jsx(r,{courses:h}),play:async({canvas:t})=>{await n.click(t.getByRole("button",{name:/提供終了したコース/})),await o(t.getByRole("button",{name:"自然言語処理 2025 Fall"})).toBeVisible()}},y={render:()=>e.jsx(r,{courses:h,activeCourseSlug:"nlp-2025f"})},x={globals:{viewport:{value:"desktop"}},render:()=>e.jsx(r,{renameable:!0}),play:async({canvas:t})=>{await n.click(t.getAllByRole("button",{name:/その他の操作/})[0]),await n.click(A(document.body).getByRole("menuitem",{name:"名前を変更"}));const a=t.getByRole("textbox",{name:/の名前を変更$/});await o(a).toHaveStyle({boxShadow:"none"}),await o(a).toHaveClass("selection:bg-muted-foreground/25","selection:text-foreground"),await n.clear(a),await n.type(a,"Attentionの復習{enter}");const s=t.getByRole("button",{name:"Attentionの復習"});await M(()=>o(s).toHaveFocus()),await o(s).toHaveStyle({outlineStyle:"none",textDecorationLine:"none"})}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveAppLayout defaultOpen={true} />
}`,...b.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  globals: {
    locale: 'en'
  },
  render: () => <InteractiveAppLayout activeCourseSlug="localized" courses={[{
    slug: 'localized',
    title: 'Quri: مقدمة في النماذج اللغوية',
    titleLocale: 'ar',
    lectures: [{
      slug: 'lecture-01',
      title: '2026: أساسيات النماذج اللغوية',
      titleLocale: 'ar'
    }]
  }]} />
}`,...i.parameters?.docs?.source},description:{story:"コース名と講義名の Arabic 翻訳はナビゲーション内でも右から左に表示される。",...i.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveAppLayout defaultOpen={false} />
}`,...w.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveAppLayout direction="rtl" />
}`,...c.parameters?.docs?.source},description:{story:"ナビゲーションが開始側へ移り、サイドバー階層も右から読む状態。",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'iphoneSE'
    }
  },
  render: () => <InteractiveAppLayout direction="rtl" defaultOpen={false} />,
  play: async ({
    canvas,
    canvasElement
  }) => {
    const trigger = canvas.getByRole('button', {
      name: 'メニュー'
    });
    await userEvent.click(trigger);
    const portal = within(canvasElement.ownerDocument.body);
    await expect(portal.getByRole('dialog')).toHaveAttribute('dir', 'rtl');
    await expect(portal.getByRole('button', {
      name: 'LLM講座 2026 Spring'
    })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
  }
}`,...l.parameters?.docs?.source},description:{story:"モバイル幅のRTLでメニューの右配置と、閉じた後のトリガーへのフォーカス復帰を確認する。",...l.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  // autodocs はデスクトップ幅で描画するため、overlay は Canvas で確認する
  globals: {
    viewport: {
      value: 'iphoneSE'
    }
  },
  render: () => <InteractiveAppLayout defaultOpen={true} />
}`,...u.parameters?.docs?.source},description:{story:"モバイル幅（iPhone SE）ではサイドバーがコンテンツに重なる overlay として開く",...u.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveAppLayout defaultOpen={true} instructorQuestions={mockInstructorQuestions} />
}`,...p.parameters?.docs?.source},description:{story:"サイドバーの「講師への質問」一覧。未読は常時表示し、既読は「すべて見る」で展開する",...p.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveAppLayout defaultOpen={true} instructorQuestions={mockInstructorQuestions.map(q => ({
    ...q,
    unread: false
  }))} />
}`,...d.parameters?.docs?.source},description:{story:"未読が無いときは、セクションに「すべて見る」だけが出る",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  render: () => <InteractiveAppLayout courses={mockCoursesWithClosed} />,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('button', {
      name: /提供終了したコース/
    })).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByRole('button', {
      name: '自然言語処理 2025 Fall'
    })).toBeNull();
  }
}`,...m.parameters?.docs?.source},description:{story:"提供終了したコースは「受講中のコース」から外し、既定で閉じた「提供終了したコース」に入れる",...m.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  render: () => <InteractiveAppLayout courses={mockCoursesWithClosed} />,
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: /提供終了したコース/
    }));
    await expect(canvas.getByRole('button', {
      name: '自然言語処理 2025 Fall'
    })).toBeVisible();
  }
}`,...g.parameters?.docs?.source},description:{story:"「提供終了したコース」を開くと、コースの下の講義と同じ段差（縦線つき）で終了コースが並ぶ",...g.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveAppLayout courses={mockCoursesWithClosed} activeCourseSlug="nlp-2025f" />
}`,...y.parameters?.docs?.source},description:{story:"表示中のコースが提供終了のときは、現在地が隠れないよう折りたたみ領域を開いて始める",...y.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  render: () => <InteractiveAppLayout renameable />,
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getAllByRole('button', {
      name: /その他の操作/
    })[0]);
    await userEvent.click(within(document.body).getByRole('menuitem', {
      name: '名前を変更'
    }));
    const input = canvas.getByRole('textbox', {
      name: /の名前を変更$/
    });
    await expect(input).toHaveStyle({
      boxShadow: 'none'
    });
    await expect(input).toHaveClass('selection:bg-muted-foreground/25', 'selection:text-foreground');
    await userEvent.clear(input);
    await userEvent.type(input, 'Attentionの復習{enter}');
    const titleButton = canvas.getByRole('button', {
      name: 'Attentionの復習'
    });
    await waitFor(() => expect(titleButton).toHaveFocus());
    await expect(titleButton).toHaveStyle({
      outlineStyle: 'none',
      textDecorationLine: 'none'
    });
  }
}`,...x.parameters?.docs?.source}}};const je=["SidebarOpen","LocalizedCourseTitles","SidebarClosed","RightToLeft","MobileRightToLeft","MobileSidebarOpen","WithInstructorQuestions","WithReadInstructorQuestionsOnly","WithClosedCourses","ClosedCoursesExpanded","ClosedCourseActive","RenameChat"];export{y as ClosedCourseActive,g as ClosedCoursesExpanded,i as LocalizedCourseTitles,l as MobileRightToLeft,u as MobileSidebarOpen,x as RenameChat,c as RightToLeft,w as SidebarClosed,b as SidebarOpen,m as WithClosedCourses,p as WithInstructorQuestions,d as WithReadInstructorQuestionsOnly,je as __namedExportsOrder,Ee as default};
