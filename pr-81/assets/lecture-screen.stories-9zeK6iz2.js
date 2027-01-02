import{u as fe,j as e,r as R}from"./iframe-D4esBrP6.js";import{B as q}from"./button-C3DCfFlP.js";import{u as ke}from"./messages-CgXvzkt-.js";import{g as Se}from"./content-locale-CeAjyRKc.js";import{T as ye}from"./quizStore-DMcyqkst.js";import{f as we}from"./date-DaHr9FbJ.js";import"./instructorQuestionCoachmarkStore-BfBJpJqE.js";import"./api-context-0Ts12BmX.js";import"./platform-uqc-XGpr.js";import"./chat-markdown-CfHh84WF.js";import"./prompt-input-f5UsxhuK.js";import{C as ve}from"./chat-history-list-CrzVIRo6.js";import{C as De,m as F}from"./material-grid-columns-BCawLtqW.js";import"./react-error-boundary-C51nS_2S.js";import"./api-CI-mV9Kf.js";import{L as _e}from"./lecture-material-section-B895PWvv.js";import{A as Ce}from"./AppLayout-Dv32FCcy.js";import"./index-D-xabJMa.js";import{S as Te}from"./SidebarContent-D6qXZ2IZ.js";import"./themeStore-vup6HBdJ.js";import{m as je}from"./material-card-story-data-BUs8Yd5E.js";import{m as ze}from"./mock-sidebar-data-DaIFAksF.js";import{r as Ae}from"./rename-first-chat-CW12ubiW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-rK53Agc3.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-XXeCU7TR.js";import"./middleware-3xuusGPK.js";import"./code-block-BNRFAJNx.js";import"./utils-DFkqoX9a.js";import"./createLucideIcon-DWC-yVsZ.js";import"./check-C8mrG9nO.js";import"./copy-BlxLG9qb.js";import"./button-BjopMpii.js";import"./popover-CmtSoph2.js";import"./index-DW1VGPwX.js";import"./index-DF9zstAl.js";import"./index-BgtONXyl.js";import"./index-Da2xsgK7.js";import"./index-1iffYSgr.js";import"./index-CDn3cvVp.js";import"./index-Lk9JWtHV.js";import"./search-Dx41tCWV.js";import"./file-text-zE-_grxQ.js";import"./x-BGiSmLNE.js";import"./editable-chat-list-BS9rPjD9.js";import"./dropdown-menu-CMVFvklF.js";import"./index-DboZQi_9.js";import"./chevron-right-Cv2CQAOr.js";import"./dialog-D8cIHVzj.js";import"./index-Cb6E39yh.js";import"./chat-suggestion-If6j2l_N.js";import"./arrow-up-ECOzOka-.js";import"./index-hNU1DSyb.js";import"./material-list-card-fNpRX0Ig.js";import"./external-link-D5_jtI4x.js";import"./tooltip-DyE01Z9q.js";import"./circle-alert-Zg0qwdST.js";import"./loader-circle-fGpdJNbq.js";import"./download-NblHVu-k.js";import"./overlay-panel-CBCdY4cV.js";import"./useMediaQuery-pK-bYXeL.js";import"./book-open-BJREtxXo.js";import"./index-BfP618pn.js";import"./plus-BTEOhc1j.js";import"./circle-user-C-Y-EHmB.js";import"./chevron-down-CMylZQzN.js";import"./settings-CQfzuXg9.js";import"./sun-CU32JCaO.js";import"./log-out-w_w4JiL9.js";import"./circle-check-3oL5qPoD.js";import"./clock-oONHVo3g.js";function W({title:s,titleLocale:o,materials:d,quizSummary:t,quizSessions:A=[],isQuizAvailable:m,isQuizDisabled:O,placeholder:Z,promptSuggestions:Y=[],attachedContexts:H=[],availableContexts:G=[],chats:K=[],onAttachContext:$,onDetachContext:J,onMaterialClick:V,onLinkMaterialClick:X,onThumbnailError:ee,materialCardLayout:te,downloadStates:ae,downloadErrorReasons:re,archiveDownload:se,onDownloadMaterials:oe,onDownloadAllMaterials:ne,onQuizClick:Q,onSessionClick:ie,onSubmit:le,onPromptSuggestionClick:ce,onChatClick:me,onRenameChat:de}){const a=ke(),pe=Z??a("lecture_prompt_placeholder"),ue=fe(n=>n.locale),ge=t!=null&&t.bestTotal>0?Math.round(t.bestScore/t.bestTotal*100):null,M=O===!0,he=!M&&(t==null||t.attemptCount===0)&&m===!1;return e.jsxs("div",{className:"relative flex h-full flex-col items-center overflow-y-auto px-6",children:[e.jsx("div",{className:"shrink-0 basis-[8vh] lg:basis-[20vh]"}),e.jsxs("div",{className:"relative z-10 mx-auto w-full max-w-2xl space-y-8 sm:max-w-3xl",children:[e.jsxs("div",{className:"space-y-1 text-center",children:[e.jsx("p",{className:"text-xs font-medium text-muted-foreground",children:a("lecture_label")}),e.jsx("h1",{className:"text-2xl font-medium tracking-tight text-foreground",...Se(o),children:s})]}),e.jsx(De,{placeholder:pe,submitLabel:a("common_send"),promptSuggestions:Y,attachedContexts:H,availableContexts:G,onAttachContext:$,onDetachContext:J,onSubmit:le,onPromptSuggestionClick:ce}),e.jsx(_e,{materials:d,onMaterialClick:V,onLinkMaterialClick:X,onThumbnailError:ee,materialCardLayout:te,downloadStates:ae,downloadErrorReasons:re,archiveDownload:se,onDownloadMaterials:oe,onDownloadAllMaterials:ne,showQuizUnavailableCard:he}),!M&&(t==null||t.attemptCount===0)&&m!==!1&&e.jsxs("div",{className:"rounded-xl border border-border bg-card/80 backdrop-blur-sm p-4 space-y-3",children:[e.jsx("p",{className:"text-base font-semibold",children:a("lecture_quiz_unattempted_title")}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("p",{className:"text-sm text-secondary-foreground",children:a("lecture_quiz_unattempted_description_1")}),e.jsx("p",{className:"text-sm text-secondary-foreground",children:a("lecture_quiz_unattempted_description_2")})]}),e.jsx(q,{size:"sm",onClick:Q,children:a("lecture_quiz_take_button")})]}),!M&&t!=null&&t.attemptCount>0&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"rounded-xl border border-border bg-card/80 backdrop-blur-sm p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-semibold",children:a("lecture_quiz_section_title")}),e.jsx("span",{className:"text-xs text-muted-foreground",children:a("lecture_quiz_attempt_count",{count:t.attemptCount})})]}),e.jsxs("div",{className:"text-center space-y-1",children:[e.jsxs("div",{className:"text-3xl font-bold tabular-nums",children:[ge??0,"%"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:a("lecture_quiz_best_label",{score:t.bestScore,total:t.bestTotal})})]}),e.jsx(ye,{topics:t.topics}),e.jsx("div",{className:"flex justify-end",children:e.jsx(q,{size:"sm",onClick:Q,children:a("lecture_quiz_retake_button")})})]}),A.length>0&&e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-medium text-muted-foreground",children:a("lecture_quiz_sessions_heading")}),e.jsx("div",{className:"divide-y divide-border rounded-xl border border-border bg-card/80 backdrop-blur-sm",children:A.map(n=>{const xe=n.totalQuestions>0?Math.round(n.score/n.totalQuestions*100):0,U=we(n.createdAt,ue),be=`${U.date} ${U.time}`;return e.jsxs("button",{className:"flex w-full cursor-pointer items-center justify-between px-4 py-3 text-start transition-colors hover:bg-muted/80 first:rounded-t-xl last:rounded-b-xl",onClick:()=>ie?.(n.sessionId),children:[e.jsxs("span",{className:"text-sm font-medium text-foreground tabular-nums",children:[a("lecture_quiz_session_score",{score:n.score,total:n.totalQuestions}),e.jsxs("span",{className:"ms-1 text-xs font-normal text-muted-foreground",children:["(",xe,"%)"]})]}),e.jsx("span",{className:"text-xs text-muted-foreground",children:be})]},n.sessionId)})})]})]}),e.jsx(ve,{heading:a("lecture_recent_chats_heading"),chats:K,onChatClick:me,onRenameChat:de})]}),e.jsx("div",{className:"shrink-0 basis-8"})]})}const{expect:B,fn:L,userEvent:Ne}=__STORYBOOK_MODULE_TEST__,Xt={title:"Screens/LectureScreen",component:W,tags:["autodocs"],parameters:{layout:"fullscreen"},args:{onMaterialClick:L()},decorators:[s=>{const[o,d]=R.useState(!0);return e.jsx(Ce,{sidebarOpen:o,onToggleSidebar:()=>d(!o),sidebar:e.jsx(Te,{...ze}),activeCourseSlug:"llm-2026s",activeLectureSlug:"lecture-02",children:e.jsx(s,{})})}]},c=[{id:"4",title:"Self-Attentionの計算手順を教えて"},{id:"5",title:"QKVの役割の違い"}],r=[{id:"mat-1",title:"講義スライド",documentType:"file",fileType:"pdf",thumbnailUrl:je,description:"PDF · 42ページ",externalUrl:null,isIndexingSkipped:!1,downloadable:!0},{id:"mat-2",title:"Attention Is All You Need",documentType:"link",fileType:null,thumbnailUrl:null,description:"外部リンク · 論文",externalUrl:"https://arxiv.org/abs/1706.03762",isIndexingSkipped:!1,downloadable:!1},{id:"mat-3",title:"演習ノートブック",documentType:"file",fileType:"ipynb",thumbnailUrl:null,description:"Jupyter · 12セル",externalUrl:null,isIndexingSkipped:!1,downloadable:!0}],Be=[...r,{id:"mat-4",title:"参考文献リスト",documentType:"link",fileType:null,thumbnailUrl:null,description:"外部リンク",externalUrl:"https://example.com/references",isIndexingSkipped:!0,downloadable:!1}],E=[r[0],{id:"mat-5",title:"事前読解テキスト",documentType:"file",fileType:"pdf",thumbnailUrl:null,description:"PDF · 8ページ",externalUrl:null,isIndexingSkipped:!1,downloadable:!0},r[2],{id:"mat-6",title:"補足資料",documentType:"file",fileType:"pdf",thumbnailUrl:null,description:"PDF · 3ページ",externalUrl:null,isIndexingSkipped:!1,downloadable:!0},{id:"mat-7",title:"配布不可の講義ノート",documentType:"file",fileType:"pdf",thumbnailUrl:null,description:"PDF · 15ページ",externalUrl:null,isIndexingSkipped:!1,downloadable:!1},r[1]],I={bestScore:8,bestTotal:10,attemptCount:2,topics:[{slug:"self-attention",name:"自己注意機構",correct:3,total:3},{slug:"positional-encoding",name:"位置エンコーディング",correct:2,total:2},{slug:"layer-norm",name:"層正規化",correct:1,total:2},{slug:"multi-head-attention",name:"マルチヘッド注意機構",correct:2,total:3}]},i=["この講義を要約して","重要なポイントは？","演習問題を出して"],p={globals:{viewport:{value:"desktop"}},args:{title:"第2回: Transformer アーキテクチャ",materials:r,quizSummary:I,chats:c,promptSuggestions:i},play:async({args:s,canvas:o})=>{await Ne.click(o.getByRole("button",{name:/講義スライド/})),await B(s.onMaterialClick).toHaveBeenCalledWith(B.objectContaining({id:"mat-1",documentType:"file"})),await B(F(o.getByText("講義スライド"),o.getByText("Attention Is All You Need"))).toBe(2)}},u={args:{title:"第2回: Transformer アーキテクチャ",materials:r,quizSummary:I,materialCardLayout:!0},play:async({canvas:s})=>{await B(F(s.getByText("講義スライド"),s.getByText("Attention Is All You Need"))).toBe(3)}},g={args:{title:"第3回: ニューラルネットワーク入門",materials:r.slice(0,2),quizSummary:null,chats:c,promptSuggestions:i}},h={args:{title:"第5回: RLHF とアラインメント",materials:[]}},x={args:{title:"第4回: ファインチューニング入門",materials:r.slice(0,2),quizSummary:{bestScore:0,bestTotal:0,attemptCount:0,topics:[]},isQuizAvailable:!0,chats:c,promptSuggestions:i}},b={args:{title:"第6回: プロンプトエンジニアリング",materials:r.slice(0,2),quizSummary:null,isQuizAvailable:!1,chats:[],promptSuggestions:i}},f={args:{title:"第8回: 理解度チェックを運用しないコースの講義",materials:r.slice(0,2),quizSummary:I,isQuizAvailable:!0,isQuizDisabled:!0,chats:c,promptSuggestions:i}},k={args:{title:"第7回: 外部リンク教材を含む講義",materials:Be,quizSummary:null,chats:c,promptSuggestions:i}},S={args:{title:"第1回: 大規模言語モデルの基礎",materials:E,quizSummary:null,chats:c,promptSuggestions:i,onDownloadMaterials:()=>{},onDownloadAllMaterials:()=>{}}},P=["mat-1","mat-5","mat-3","mat-6"],l={title:"第1回: 大規模言語モデルの基礎",materials:E,isQuizDisabled:!0,onDownloadMaterials:L(),onDownloadAllMaterials:L()},y={args:{...l,archiveDownload:{phase:"downloading"}}},w={args:{...l,archiveDownload:{phase:"downloading"},downloadStates:{"mat-1":"downloading","mat-5":"queued"}}},v={args:{...l,archiveDownload:{phase:"creating_zip"}}},D={args:{...l,archiveDownload:{phase:"started",failedIds:[]}}},_={args:{...l,archiveDownload:{phase:"started",failedIds:["mat-3","mat-6"]}}},C={args:{...l,archiveDownload:{phase:"error",reason:"fetch",failedIds:P}}},T={args:{...l,archiveDownload:{phase:"error",reason:"archive",failedIds:P}}},j={args:{...l,archiveDownload:{phase:"error",reason:"too_large",failedIds:P}}};function Ie(){const[s,o]=R.useState(c);return e.jsx(W,{title:"第2回: Transformer アーキテクチャ",materials:r,quizSummary:I,promptSuggestions:i,chats:s,onRenameChat:(d,t)=>o(A=>A.map(m=>m.id===d.id?{...m,title:t}:m))})}const N={globals:{viewport:{value:"desktop"}},render:()=>e.jsx(Ie,{}),play:Ae},z={globals:{locale:"en"},args:{title:"https://example.com — هندسة بنية المحول",titleLocale:"ar",materials:[]}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  args: {
    title: '第2回: Transformer アーキテクチャ',
    materials: mockMaterials,
    quizSummary: mockQuizSummary,
    chats: mockChats,
    promptSuggestions: mockPromptSuggestions
  },
  play: async ({
    args,
    canvas
  }) => {
    // ファイル教材カードが button として描画され、クリックで教材ごと親へ通知される
    await userEvent.click(canvas.getByRole('button', {
      name: /講義スライド/
    }));
    await expect(args.onMaterialClick).toHaveBeenCalledWith(expect.objectContaining({
      id: 'mat-1',
      documentType: 'file'
    }));
    await expect(materialGridColumns(canvas.getByText('講義スライド'), canvas.getByText('Attention Is All You Need'))).toBe(2);
  }
}`,...p.parameters?.docs?.source},description:{story:"受験済み。「詳細を見る」と「もう一度チェックする」が表示される",...p.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第2回: Transformer アーキテクチャ',
    materials: mockMaterials,
    quizSummary: mockQuizSummary,
    materialCardLayout: true
  },
  play: async ({
    canvas
  }) => {
    await expect(materialGridColumns(canvas.getByText('講義スライド'), canvas.getByText('Attention Is All You Need'))).toBe(3);
  }
}`,...u.parameters?.docs?.source},description:{story:"新レイアウトでは、教材カードを入力欄と同じ幅の 3 列に並べる",...u.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第3回: ニューラルネットワーク入門',
    materials: mockMaterials.slice(0, 2),
    quizSummary: null,
    chats: mockChats,
    promptSuggestions: mockPromptSuggestions
  }
}`,...g.parameters?.docs?.source},description:{story:"未実施（quizSummary が null）。理解度チェックカードに「未実施」が表示され、任意性の説明文と「チェックを受ける」ボタンも表示される",...g.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第5回: RLHF とアラインメント',
    materials: []
  }
}`,...h.parameters?.docs?.source},description:{story:"コンテンツなし（新規講義）",...h.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第4回: ファインチューニング入門',
    materials: mockMaterials.slice(0, 2),
    quizSummary: {
      bestScore: 0,
      bestTotal: 0,
      attemptCount: 0,
      topics: []
    },
    isQuizAvailable: true,
    chats: mockChats,
    promptSuggestions: mockPromptSuggestions
  }
}`,...x.parameters?.docs?.source},description:{story:"is_quiz_available = true: 未実施でクリック可能。開始画面に遷移する前に任意性（宿題ではない・修了要件に影響しない）の説明文が表示される",...x.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第6回: プロンプトエンジニアリング',
    materials: mockMaterials.slice(0, 2),
    quizSummary: null,
    isQuizAvailable: false,
    chats: [],
    promptSuggestions: mockPromptSuggestions
  }
}`,...b.parameters?.docs?.source},description:{story:"is_quiz_available = false: 準備中、クリック不可",...b.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第8回: 理解度チェックを運用しないコースの講義',
    materials: mockMaterials.slice(0, 2),
    quizSummary: mockQuizSummary,
    isQuizAvailable: true,
    isQuizDisabled: true,
    chats: mockChats,
    promptSuggestions: mockPromptSuggestions
  }
}`,...f.parameters?.docs?.source},description:{story:"コースが理解度チェックを使わない設定なら、講義単位の「準備中」と違い関連 UI を一切出さない",...f.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第7回: 外部リンク教材を含む講義',
    materials: mockMaterialsWithSkipped,
    quizSummary: null,
    chats: mockChats,
    promptSuggestions: mockPromptSuggestions
  }
}`,...k.parameters?.docs?.source},description:{story:"Notion 以外の外部 URL の教材はインデックス化されず、質問に対応していない旨のサブラベルが出る",...k.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第1回: 大規模言語モデルの基礎',
    materials: mockDownloadableMaterials,
    quizSummary: null,
    chats: mockChats,
    promptSuggestions: mockPromptSuggestions,
    onDownloadMaterials: () => {},
    onDownloadAllMaterials: () => {}
  }
}`,...S.parameters?.docs?.source},description:{story:"ダウンロードが許可されたファイル教材だけ右端にボタンが出る。状態ごとの見え方は LectureMaterialSection を参照",...S.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'downloading'
    }
  }
}`,...y.parameters?.docs?.source},description:{story:"一括の教材取得中は対象の個別保存を止めて理由を伝えるが、外部リンクは開ける",...y.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'downloading'
    },
    downloadStates: {
      'mat-1': 'downloading',
      'mat-5': 'queued'
    }
  }
}`,...w.parameters?.docs?.source},description:{story:"先に押した個別保存の表示を保ち、一括対象から重複して保存を開始しない",...w.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'creating_zip'
    }
  }
}`,...v.parameters?.docs?.source},description:{story:"ZIP 作成中は一括ボタンで知らせ、対象の個別保存は止めたままにする",...v.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'started',
      failedIds: []
    }
  }
}`,...D.parameters?.docs?.source},description:{story:"ZIP 保存をブラウザへ渡したことを知らせる。保存完了とは表示しない",...D.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'started',
      failedIds: ['mat-3', 'mat-6']
    }
  }
}`,..._.parameters?.docs?.source},description:{story:"一部失敗では成功分の ZIP 保存を開始し、含まれなかった教材名をダイアログで知らせる",..._.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'error',
      reason: 'fetch',
      failedIds: bulkTargetIds
    }
  }
}`,...C.parameters?.docs?.source},description:{story:"全件取得に失敗したら、保存を開始していないことと教材名を知らせる",...C.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'error',
      reason: 'archive',
      failedIds: bulkTargetIds
    }
  }
}`,...T.parameters?.docs?.source},description:{story:"取得後の ZIP 作成・保存準備に失敗したら、ZIP を保存できなかったことを知らせる",...T.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'error',
      reason: 'too_large',
      failedIds: bulkTargetIds
    }
  }
}`,...j.parameters?.docs?.source},description:{story:"合計 100MB を超えたら保存を開始せずに知らせ、追加の保存操作は置かない",...j.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'desktop'
    }
  },
  render: () => <RenameChatStory />,
  play: renameFirstChat
}`,...N.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  globals: {
    locale: 'en'
  },
  args: {
    title: 'https://example.com — هندسة بنية المحول',
    titleLocale: 'ar',
    materials: []
  }
}`,...z.parameters?.docs?.source},description:{story:"URL で始まるアラビア語の講義名も、アラビア語の本文方向で表示される。",...z.parameters?.docs?.description}}};const ea=["WithQuizResult","MaterialCardLayout","NoQuizResult","Empty","QuizAvailableNotTaken","QuizNotAvailable","QuizDisabledCourse","WithSkippedMaterial","MaterialDownload","BulkDownloadInProgress","BulkDownloadWaiting","BulkDownloadCreatingZip","BulkDownloadStarted","BulkDownloadPartialFailure","BulkDownloadAllFailed","BulkDownloadArchiveFailed","BulkDownloadTooLarge","RenameChat","ArabicUrlLeadingTitle"];export{z as ArabicUrlLeadingTitle,C as BulkDownloadAllFailed,T as BulkDownloadArchiveFailed,v as BulkDownloadCreatingZip,y as BulkDownloadInProgress,_ as BulkDownloadPartialFailure,D as BulkDownloadStarted,j as BulkDownloadTooLarge,w as BulkDownloadWaiting,h as Empty,u as MaterialCardLayout,S as MaterialDownload,g as NoQuizResult,x as QuizAvailableNotTaken,f as QuizDisabledCourse,b as QuizNotAvailable,N as RenameChat,p as WithQuizResult,k as WithSkippedMaterial,ea as __namedExportsOrder,Xt as default};
