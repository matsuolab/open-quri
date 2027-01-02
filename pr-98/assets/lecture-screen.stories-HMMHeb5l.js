import{u as fe,j as e,r as E}from"./iframe-i83ssKp3.js";import{B as q}from"./button-CMzacdZe.js";import{u as ke}from"./messages-NAkZ7td5.js";import{g as we}from"./content-locale-C0J9oarp.js";import{T as Se}from"./quizStore-DnJTWy_f.js";import{f as ve}from"./date-8zcTx9o-.js";import"./instructorQuestionCoachmarkStore-Co1dl6u8.js";import"./api-context-zQ37b8xF.js";import"./platform-9oc3DoPS.js";import"./chat-markdown-DL2aicRV.js";import"./prompt-input-CAuPwrT0.js";import{C as De}from"./chat-history-list-c1LGl4Bg.js";import{C as _e,m as F}from"./material-grid-columns-BNMztYUN.js";import"./react-error-boundary-Dsly4r0-.js";import"./api-hnl1F2kv.js";import{L as Te}from"./lecture-material-section-Cr6a1cLs.js";import{A as Ce}from"./AppLayout-CWOzIJ3s.js";import"./index-Bgc4ZI2J.js";import{S as Ae}from"./SidebarContent-Dho2vS_-.js";import"./themeStore-CR9SvUvf.js";import{m as je}from"./material-card-story-data-nYgAp5S3.js";import{m as Be}from"./mock-sidebar-data-BfMJ11dv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Db_bJotD.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-XXeCU7TR.js";import"./middleware-3xuusGPK.js";import"./utils-DFkqoX9a.js";import"./createLucideIcon-8dk4PxVr.js";import"./check-CB5AQe-i.js";import"./copy-Ce86Jxad.js";import"./button-Wsm4wxlm.js";import"./popover-66pK4HWn.js";import"./index-Wcj-K1qc.js";import"./index-Da46Xk06.js";import"./index-CslQAsRk.js";import"./index-CFEfdO-C.js";import"./index-Badf2zA1.js";import"./index-BCZ28nC2.js";import"./index-BTw6uttj.js";import"./search-P08eUd7b.js";import"./file-text-D4WvmoU9.js";import"./x-DtNyMozT.js";import"./editable-chat-list-gxLzhzD9.js";import"./dropdown-menu-DUfYUQWp.js";import"./index-D0eMWbde.js";import"./chevron-right-DgYcHEwI.js";import"./dialog-BeDq_aKl.js";import"./index-BawnHFRL.js";import"./chat-suggestion-C0UBcM_Q.js";import"./arrow-up-ydzsC0-f.js";import"./index-hNU1DSyb.js";import"./material-list-card-GEm60tUI.js";import"./external-link-E9JdL3i_.js";import"./tooltip-BMDx1WWF.js";import"./circle-alert-Br9hKqMB.js";import"./loader-circle-B867DgwT.js";import"./download-sUfuGPJR.js";import"./overlay-panel-B76ma_hR.js";import"./useMediaQuery-CCI1RJy9.js";import"./book-open-Bq-XODal.js";import"./index-BQcQER81.js";import"./plus-BvzwnWwJ.js";import"./circle-user-EFiyBsig.js";import"./chevron-down-CISikXsS.js";import"./settings-BKIZ-ezX.js";import"./sun-D52XYFQL.js";import"./log-out-B6sxLOGG.js";import"./circle-check-BuFAaxKh.js";import"./clock-DkPaM6wL.js";function W({title:a,titleLocale:s,materials:d,quizSummary:t,quizSessions:N=[],isQuizAvailable:m,isQuizDisabled:Z,placeholder:Y,promptSuggestions:H=[],attachedContexts:$=[],availableContexts:G=[],chats:V=[],onAttachContext:K,onDetachContext:J,onMaterialClick:X,onLinkMaterialClick:ee,onThumbnailError:te,materialCardLayout:ae,downloadStates:re,downloadErrorReasons:se,archiveDownload:oe,onDownloadMaterials:ne,onDownloadAllMaterials:ie,onQuizClick:R,onSessionClick:le,onSubmit:ce,onPromptSuggestionClick:me,onChatClick:de,onRenameChat:pe}){const r=ke(),ue=Y??r("lecture_prompt_placeholder"),ge=fe(n=>n.locale),he=t!=null&&t.bestTotal>0?Math.round(t.bestScore/t.bestTotal*100):null,L=Z===!0,xe=!L&&(t==null||t.attemptCount===0)&&m===!1;return e.jsxs("div",{className:"relative flex h-full flex-col items-center overflow-y-auto px-6",children:[e.jsx("div",{className:"shrink-0 basis-[8vh] lg:basis-[20vh]"}),e.jsxs("div",{className:"relative z-10 mx-auto w-full max-w-2xl space-y-8 sm:max-w-3xl",children:[e.jsxs("div",{className:"space-y-1 text-center",children:[e.jsx("p",{className:"text-xs font-medium text-muted-foreground",children:r("lecture_label")}),e.jsx("h1",{className:"text-2xl font-medium tracking-tight text-foreground",...we(s),children:a})]}),e.jsx(_e,{placeholder:ue,submitLabel:r("common_send"),promptSuggestions:H,attachedContexts:$,availableContexts:G,onAttachContext:K,onDetachContext:J,onSubmit:ce,onPromptSuggestionClick:me}),e.jsx(Te,{materials:d,onMaterialClick:X,onLinkMaterialClick:ee,onThumbnailError:te,materialCardLayout:ae,downloadStates:re,downloadErrorReasons:se,archiveDownload:oe,onDownloadMaterials:ne,onDownloadAllMaterials:ie,showQuizUnavailableCard:xe}),!L&&(t==null||t.attemptCount===0)&&m!==!1&&e.jsxs("div",{className:"rounded-xl border border-border bg-card/80 backdrop-blur-sm p-4 space-y-3",children:[e.jsx("p",{className:"text-base font-semibold",children:r("lecture_quiz_unattempted_title")}),e.jsxs("div",{className:"space-y-1",children:[e.jsx("p",{className:"text-sm text-secondary-foreground",children:r("lecture_quiz_unattempted_description_1")}),e.jsx("p",{className:"text-sm text-secondary-foreground",children:r("lecture_quiz_unattempted_description_2")})]}),e.jsx(q,{size:"sm",onClick:R,children:r("lecture_quiz_take_button")})]}),!L&&t!=null&&t.attemptCount>0&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"rounded-xl border border-border bg-card/80 backdrop-blur-sm p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"text-sm font-semibold",children:r("lecture_quiz_section_title")}),e.jsx("span",{className:"text-xs text-muted-foreground",children:r("lecture_quiz_attempt_count",{count:t.attemptCount})})]}),e.jsxs("div",{className:"text-center space-y-1",children:[e.jsxs("div",{className:"text-3xl font-bold tabular-nums",children:[he??0,"%"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:r("lecture_quiz_best_label",{score:t.bestScore,total:t.bestTotal})})]}),e.jsx(Se,{topics:t.topics}),e.jsx("div",{className:"flex justify-end",children:e.jsx(q,{size:"sm",onClick:R,children:r("lecture_quiz_retake_button")})})]}),N.length>0&&e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-xs font-medium text-muted-foreground",children:r("lecture_quiz_sessions_heading")}),e.jsx("div",{className:"divide-y divide-border rounded-xl border border-border bg-card/80 backdrop-blur-sm",children:N.map(n=>{const be=n.totalQuestions>0?Math.round(n.score/n.totalQuestions*100):0,U=ve(n.createdAt,ge),ye=`${U.date} ${U.time}`;return e.jsxs("button",{className:"flex w-full cursor-pointer items-center justify-between px-4 py-3 text-start transition-colors hover:bg-muted/80 first:rounded-t-xl last:rounded-b-xl",onClick:()=>le?.(n.sessionId),children:[e.jsxs("span",{className:"text-sm font-medium text-foreground tabular-nums",children:[r("lecture_quiz_session_score",{score:n.score,total:n.totalQuestions}),e.jsxs("span",{className:"ms-1 text-xs font-normal text-muted-foreground",children:["(",be,"%)"]})]}),e.jsx("span",{className:"text-xs text-muted-foreground",children:ye})]},n.sessionId)})})]})]}),e.jsx(De,{heading:r("lecture_recent_chats_heading"),chats:V,onChatClick:de,onRenameChat:pe})]}),e.jsx("div",{className:"shrink-0 basis-8"})]})}const{expect:z,fn:P,userEvent:B,within:ze}=__STORYBOOK_MODULE_TEST__,Kt={title:"Screens/LectureScreen",component:W,tags:["autodocs"],parameters:{layout:"fullscreen"},args:{onMaterialClick:P()},decorators:[a=>{const[s,d]=E.useState(!0);return e.jsx(Ce,{sidebarOpen:s,onToggleSidebar:()=>d(!s),sidebar:e.jsx(Ae,{...Be}),activeCourseSlug:"llm-2026s",activeLectureSlug:"lecture-02",children:e.jsx(a,{})})}]},c=[{id:"4",title:"Self-Attentionの計算手順を教えて"},{id:"5",title:"QKVの役割の違い"}],o=[{id:"mat-1",title:"講義スライド",documentType:"file",fileType:"pdf",thumbnailUrl:je,description:"PDF · 42ページ",externalUrl:null,isIndexingSkipped:!1,downloadable:!0},{id:"mat-2",title:"Attention Is All You Need",documentType:"link",fileType:null,thumbnailUrl:null,description:"外部リンク · 論文",externalUrl:"https://arxiv.org/abs/1706.03762",isIndexingSkipped:!1,downloadable:!1},{id:"mat-3",title:"演習ノートブック",documentType:"file",fileType:"ipynb",thumbnailUrl:null,description:"Jupyter · 12セル",externalUrl:null,isIndexingSkipped:!1,downloadable:!0}],Ne=[...o,{id:"mat-4",title:"参考文献リスト",documentType:"link",fileType:null,thumbnailUrl:null,description:"外部リンク",externalUrl:"https://example.com/references",isIndexingSkipped:!0,downloadable:!1}],O=[o[0],{id:"mat-5",title:"事前読解テキスト",documentType:"file",fileType:"pdf",thumbnailUrl:null,description:"PDF · 8ページ",externalUrl:null,isIndexingSkipped:!1,downloadable:!0},o[2],{id:"mat-6",title:"補足資料",documentType:"file",fileType:"pdf",thumbnailUrl:null,description:"PDF · 3ページ",externalUrl:null,isIndexingSkipped:!1,downloadable:!0},{id:"mat-7",title:"配布不可の講義ノート",documentType:"file",fileType:"pdf",thumbnailUrl:null,description:"PDF · 15ページ",externalUrl:null,isIndexingSkipped:!1,downloadable:!1},o[1]],M={bestScore:8,bestTotal:10,attemptCount:2,topics:[{slug:"self-attention",name:"自己注意機構",correct:3,total:3},{slug:"positional-encoding",name:"位置エンコーディング",correct:2,total:2},{slug:"layer-norm",name:"層正規化",correct:1,total:2},{slug:"multi-head-attention",name:"マルチヘッド注意機構",correct:2,total:3}]},i=["この講義を要約して","重要なポイントは？","演習問題を出して"],p={args:{title:"第2回: Transformer アーキテクチャ",materials:o,quizSummary:M,chats:c,promptSuggestions:i},play:async({args:a,canvas:s})=>{await B.click(s.getByRole("button",{name:/講義スライド/})),await z(a.onMaterialClick).toHaveBeenCalledWith(z.objectContaining({id:"mat-1",documentType:"file"})),await z(F(s.getByText("講義スライド"),s.getByText("Attention Is All You Need"))).toBe(2)}},u={args:{title:"第2回: Transformer アーキテクチャ",materials:o,quizSummary:M,materialCardLayout:!0},play:async({canvas:a})=>{await z(F(a.getByText("講義スライド"),a.getByText("Attention Is All You Need"))).toBe(3)}},g={args:{title:"第3回: ニューラルネットワーク入門",materials:o.slice(0,2),quizSummary:null,chats:c,promptSuggestions:i}},h={args:{title:"第5回: RLHF とアラインメント",materials:[]}},x={args:{title:"第4回: ファインチューニング入門",materials:o.slice(0,2),quizSummary:{bestScore:0,bestTotal:0,attemptCount:0,topics:[]},isQuizAvailable:!0,chats:c,promptSuggestions:i}},b={args:{title:"第6回: プロンプトエンジニアリング",materials:o.slice(0,2),quizSummary:null,isQuizAvailable:!1,chats:[],promptSuggestions:i}},y={args:{title:"第8回: 理解度チェックを運用しないコースの講義",materials:o.slice(0,2),quizSummary:M,isQuizAvailable:!0,isQuizDisabled:!0,chats:c,promptSuggestions:i}},f={args:{title:"第7回: 外部リンク教材を含む講義",materials:Ne,quizSummary:null,chats:c,promptSuggestions:i}},k={args:{title:"第1回: 大規模言語モデルの基礎",materials:O,quizSummary:null,chats:c,promptSuggestions:i,onDownloadMaterials:()=>{},onDownloadAllMaterials:()=>{}}},Q=["mat-1","mat-5","mat-3","mat-6"],l={title:"第1回: 大規模言語モデルの基礎",materials:O,isQuizDisabled:!0,onDownloadMaterials:P(),onDownloadAllMaterials:P()},w={args:{...l,archiveDownload:{phase:"downloading"}}},S={args:{...l,archiveDownload:{phase:"downloading"},downloadStates:{"mat-1":"downloading","mat-5":"queued"}}},v={args:{...l,archiveDownload:{phase:"creating_zip"}}},D={args:{...l,archiveDownload:{phase:"started",failedIds:[]}}},_={args:{...l,archiveDownload:{phase:"started",failedIds:["mat-3","mat-6"]}}},T={args:{...l,archiveDownload:{phase:"error",reason:"fetch",failedIds:Q}}},C={args:{...l,archiveDownload:{phase:"error",reason:"archive",failedIds:Q}}},A={args:{...l,archiveDownload:{phase:"error",reason:"too_large",failedIds:Q}}};function Ie(){const[a,s]=E.useState(c);return e.jsx(W,{title:"第2回: Transformer アーキテクチャ",materials:o,quizSummary:M,promptSuggestions:i,chats:a,onRenameChat:(d,t)=>s(N=>N.map(m=>m.id===d.id?{...m,title:t}:m))})}const I={render:()=>e.jsx(Ie,{}),play:async({canvas:a})=>{await B.click(a.getAllByRole("button",{name:/その他の操作/})[0]),await B.click(ze(document.body).getByRole("menuitem",{name:"名前を変更"}));const s=a.getByRole("textbox",{name:/の名前を変更$/});await B.clear(s),await B.type(s,"Attentionの復習{enter}"),await z(a.getByText("Attentionの復習")).toBeVisible()}},j={globals:{locale:"en"},args:{title:"https://example.com — هندسة بنية المحول",titleLocale:"ar",materials:[]}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:"is_quiz_available = false: 準備中、クリック不可",...b.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第8回: 理解度チェックを運用しないコースの講義',
    materials: mockMaterials.slice(0, 2),
    quizSummary: mockQuizSummary,
    isQuizAvailable: true,
    isQuizDisabled: true,
    chats: mockChats,
    promptSuggestions: mockPromptSuggestions
  }
}`,...y.parameters?.docs?.source},description:{story:"コースが理解度チェックを使わない設定なら、講義単位の「準備中」と違い関連 UI を一切出さない",...y.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第7回: 外部リンク教材を含む講義',
    materials: mockMaterialsWithSkipped,
    quizSummary: null,
    chats: mockChats,
    promptSuggestions: mockPromptSuggestions
  }
}`,...f.parameters?.docs?.source},description:{story:"Notion 以外の外部 URL の教材はインデックス化されず、質問に対応していない旨のサブラベルが出る",...f.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    title: '第1回: 大規模言語モデルの基礎',
    materials: mockDownloadableMaterials,
    quizSummary: null,
    chats: mockChats,
    promptSuggestions: mockPromptSuggestions,
    onDownloadMaterials: () => {},
    onDownloadAllMaterials: () => {}
  }
}`,...k.parameters?.docs?.source},description:{story:"ダウンロードが許可されたファイル教材だけ右端にボタンが出る。状態ごとの見え方は LectureMaterialSection を参照",...k.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'downloading'
    }
  }
}`,...w.parameters?.docs?.source},description:{story:"一括の教材取得中は対象の個別保存を止めて理由を伝えるが、外部リンクは開ける",...w.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:"先に押した個別保存の表示を保ち、一括対象から重複して保存を開始しない",...S.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:"一部失敗では成功分の ZIP 保存を開始し、含まれなかった教材名をダイアログで知らせる",..._.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'error',
      reason: 'fetch',
      failedIds: bulkTargetIds
    }
  }
}`,...T.parameters?.docs?.source},description:{story:"全件取得に失敗したら、保存を開始していないことと教材名を知らせる",...T.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'error',
      reason: 'archive',
      failedIds: bulkTargetIds
    }
  }
}`,...C.parameters?.docs?.source},description:{story:"取得後の ZIP 作成・保存準備に失敗したら、ZIP を保存できなかったことを知らせる",...C.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...bulkDownloadArgs,
    archiveDownload: {
      phase: 'error',
      reason: 'too_large',
      failedIds: bulkTargetIds
    }
  }
}`,...A.parameters?.docs?.source},description:{story:"合計 100MB を超えたら保存を開始せずに知らせ、追加の保存操作は置かない",...A.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <RenameChatStory />,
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
    await userEvent.clear(input);
    await userEvent.type(input, 'Attentionの復習{enter}');
    await expect(canvas.getByText('Attentionの復習')).toBeVisible();
  }
}`,...I.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  globals: {
    locale: 'en'
  },
  args: {
    title: 'https://example.com — هندسة بنية المحول',
    titleLocale: 'ar',
    materials: []
  }
}`,...j.parameters?.docs?.source},description:{story:"URL で始まるアラビア語の講義名も、アラビア語の本文方向で表示される。",...j.parameters?.docs?.description}}};const Jt=["WithQuizResult","MaterialCardLayout","NoQuizResult","Empty","QuizAvailableNotTaken","QuizNotAvailable","QuizDisabledCourse","WithSkippedMaterial","MaterialDownload","BulkDownloadInProgress","BulkDownloadWaiting","BulkDownloadCreatingZip","BulkDownloadStarted","BulkDownloadPartialFailure","BulkDownloadAllFailed","BulkDownloadArchiveFailed","BulkDownloadTooLarge","RenameChat","ArabicUrlLeadingTitle"];export{j as ArabicUrlLeadingTitle,T as BulkDownloadAllFailed,C as BulkDownloadArchiveFailed,v as BulkDownloadCreatingZip,w as BulkDownloadInProgress,_ as BulkDownloadPartialFailure,D as BulkDownloadStarted,A as BulkDownloadTooLarge,S as BulkDownloadWaiting,h as Empty,u as MaterialCardLayout,k as MaterialDownload,g as NoQuizResult,x as QuizAvailableNotTaken,y as QuizDisabledCourse,b as QuizNotAvailable,I as RenameChat,p as WithQuizResult,f as WithSkippedMaterial,Jt as __namedExportsOrder,Kt as default};
