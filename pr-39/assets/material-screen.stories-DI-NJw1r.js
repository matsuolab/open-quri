import{j as e,r}from"./iframe-D5nGy6SP.js";import{B as te}from"./button-CB-Zgftk.js";import{T as ne,a as ae,b as oe}from"./tooltip-WSuVuyR6.js";import{I as re}from"./ImmersiveLayout-CUjtDGFW.js";import{C as se,a as ie,H as le,P as ce}from"./chat-5YyMVM5V.js";import{P as ue,a as pe,b as de}from"./popover-DUn0_pJA.js";import"./instructorQuestionCoachmarkStore-CbgvRxaw.js";import"./api-context-BEDsDXIx.js";import"./platform-yESFIAJw.js";import{u as z}from"./messages-nR3t_8K7.js";import{C as me}from"./ChatConversation-CHgRXO_a.js";import"./chat-markdown-DiMtaVoL.js";import{C as M}from"./chat-history-list-ChgQQFNW.js";import"./prompt-input-CoyHOoyv.js";import"./react-error-boundary-CB4sDhHD.js";import"./api-Bvf63Vea.js";import{c as ge}from"./utils-DFkqoX9a.js";import{D as he}from"./download-Dwi3BBRi.js";import{P as xe}from"./plus-B-d0-1wU.js";import{E as Q}from"./external-link-B5mm_riv.js";import{F as ye}from"./folder-open-CHC71ozR.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Co9vIUPB.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./index-Cg0skl4P.js";import"./index-CywB35Eb.js";import"./index-BNlK7EVf.js";import"./index-mIOgqkJU.js";import"./index-CVSnpAEj.js";import"./index-Bzy07iQl.js";import"./overlay-panel-BQX_SiV4.js";import"./index-DdwZ8bXZ.js";import"./index-Bzjnv0kY.js";import"./useMediaQuery-DSh0LMnl.js";import"./utils-XXeCU7TR.js";import"./createLucideIcon-Ccs7bJ-N.js";import"./x-IU60FRVr.js";import"./middleware-3xuusGPK.js";import"./chat-message-D6j2AbdB.js";import"./InstructorQuestionPopover-wjSEHuT6.js";import"./label-CTGGtC5S.js";import"./index-aAxnUWSk.js";import"./textarea-D7ayXrHg.js";import"./content-locale-OBoYPDMi.js";import"./circle-check-BialXvjP.js";import"./info-Dn7-RC_6.js";import"./loader-circle-BMLuV5Ml.js";import"./citation-sources-yhpSVA56.js";import"./chevron-down-B1-36KVD.js";import"./file-text-DnN1roeD.js";import"./dialog-CTCDOHG3.js";import"./chat-suggestion-DdA_keLP.js";import"./InstructorQuestionDetailPanel-Dw61byPP.js";import"./chevron-right-G0awLQ_-.js";import"./check-CBJNpzGs.js";import"./arrow-up-DAbiP1gI.js";import"./chevron-left-BI80B9vG.js";import"./thumbs-up-Bax6UOnD.js";import"./editable-chat-list-C2fqoclb.js";import"./dropdown-menu-DQfopUqt.js";import"./search-zyqLENlP.js";import"./index-hNU1DSyb.js";function be({currentPage:n,totalPages:t,className:o}){return e.jsx("span",{className:ge("text-xs tabular-nums text-secondary-foreground",o),children:e.jsxs("bdi",{dir:"ltr",children:[n," / ",t]})})}const q=()=>{};function fe({onNewChat:n,onClose:t,chats:o=[],allChats:a=[],onChatClick:s,onRenameChat:i,inputValue:p="",onInputChange:m=q,onSubmit:u=q,messages:g=[],placeholder:f,instructorQuestionDetail:S,...D}){const h=z(),W=f??h("material_chat_placeholder"),[V,P]=r.useState(!1),j=r.useRef(!1),B=o.length>0?e.jsx(M,{className:"w-full max-w-2xl px-2",heading:h("material_chat_recent_heading"),chats:o,onChatClick:s,onRenameChat:i}):void 0;return e.jsxs(se,{className:"[@media(width>=1024px)]:[&_[data-slot=chat-message-bubble]]:text-sm [@media(width>=1024px)]:[&_[data-slot=chat-message-bubble]]:leading-normal",children:[e.jsxs(ie,{children:[(a.length>0||n)&&e.jsxs("span",{className:"inline-flex items-center rounded-full border border-border glass px-1",children:[a.length>0&&e.jsxs(ue,{open:V,onOpenChange:x=>{!x&&j.current||P(x)},children:[e.jsx(pe,{className:"p-2 text-secondary-foreground transition-colors hover:text-foreground tap-target","aria-label":h("material_chat_history"),children:e.jsx(le,{className:"size-4"})}),e.jsx(de,{align:"start",className:"max-h-80 w-72 overflow-y-auto p-2",children:e.jsx(M,{heading:h("material_chat_history"),chats:a,onChatClick:x=>{P(!1),s?.(x)},onRenameChat:i,onEditingChange:x=>{j.current=x}})})]}),n&&e.jsx("button",{onClick:n,className:"p-2 text-secondary-foreground transition-colors hover:text-foreground tap-target","aria-label":h("material_chat_new"),children:e.jsx(xe,{className:"size-4"})})]}),t&&e.jsx("button",{onClick:t,className:"inline-flex rounded-full border border-border glass p-2 text-secondary-foreground transition-colors hover:text-foreground tap-target","aria-label":h("material_chat_close"),children:e.jsx(ce,{className:"size-4 rtl:-scale-x-100"})})]}),e.jsx("div",{className:"min-h-0 flex-1 [&_[data-slot=chat-screen-footer]]:pb-4",children:e.jsx(me,{...D,messages:g,inputValue:p,onInputChange:m,onSubmit:u,placeholder:W,emptyPrompt:h("material_chat_empty"),emptyStateFooter:B,instructorQuestionDetail:S&&{...S,forceOverlay:!0}})})]})}function d({children:n,onClose:t,currentPage:o,totalPages:a,onDownload:s,headerActions:i,headerStandaloneActions:p,chatPanelOpen:m=!1,onToggleChatPanel:u,onNewChat:g,chats:f,allChats:S,onChatClick:D,onRenameChat:h,...W}){const V=z(),[P,j]=r.useState(m),B=()=>{u?u():j(ee=>!ee)},x=i??(o!=null&&a!=null?e.jsxs(e.Fragment,{children:[e.jsx(be,{currentPage:o,totalPages:a}),s&&e.jsx("button",{onClick:s,className:"p-2 text-secondary-foreground transition-colors hover:text-foreground tap-target","aria-label":V("material_download_aria"),children:e.jsx(he,{className:"size-4"})})]}):void 0),Z=e.jsx(fe,{...W,onNewChat:g,onClose:B,chats:f,allChats:S,onChatClick:D,onRenameChat:h});return e.jsx(re,{onClose:t,headerActions:x,headerStandaloneActions:p,sidePanel:Z,sidePanelOpen:u?m:P,onToggleSidePanel:B,children:n})}const{expect:l,userEvent:c,waitFor:we,within:y}=__STORYBOOK_MODULE_TEST__,Dt={title:"Screens/MaterialScreen",component:d,tags:["autodocs"],parameters:{layout:"fullscreen"}},F=[{id:"1",role:"user",content:"この教材の Attention 機構について質問があります"},{id:"2",role:"assistant",content:`はい、Attention機構についてお答えします。

Attentionは入力シーケンスの各要素間の関連度を計算し、重要な情報に焦点を当てる仕組みです。

## ポイント

- **Query**: 何を探しているか
- **Key**: 何が提供できるか
- **Value**: 実際に渡す情報

何について詳しく知りたいですか？`}],U={onFeedback:()=>{}};function b(){return e.jsx("div",{className:"flex h-full items-center justify-center text-muted-foreground",children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"mb-2 text-4xl",children:"📄"}),e.jsx("p",{children:"PDF ビューア領域"}),e.jsx("p",{className:"mt-1 text-xs",children:"attention_mechanism.pdf"})]})})}function $(){const[n,t]=r.useState(!0),[o,a]=r.useState(""),[s,i]=r.useState(3);return e.jsx(d,{title:"第3回: ニューラルネットワーク入門 / attention_mechanism.pdf",onClose:()=>{},currentPage:s,totalPages:12,onPrevPage:()=>i(p=>Math.max(1,p-1)),onNextPage:()=>i(p=>Math.min(12,p+1)),onDownload:()=>{},chatPanelOpen:n,onToggleChatPanel:()=>t(!n),messages:F,inputValue:o,onInputChange:a,onSubmit:()=>a(""),...U,suggestions:["この図を解説して","この数式の意味は？","要約して"],onNewChat:()=>{},chats:[{id:"1",title:"Transformerの仕組みについて"},{id:"2",title:"Attentionの計算方法"}],allChats:[{id:"1",title:"Transformerの仕組みについて"},{id:"2",title:"Attentionの計算方法"},{id:"3",title:"Self-Attentionの直感的理解"},{id:"4",title:"Multi-Head Attentionとは"}],children:e.jsx(b,{})})}const R={render:()=>e.jsx($,{})};function Ce(){const[n,t]=r.useState(!1),[o,a]=r.useState("");return e.jsx(d,{title:"第3回: ニューラルネットワーク入門 / attention_mechanism.pdf",onClose:()=>{},currentPage:1,totalPages:12,onPrevPage:()=>{},onNextPage:()=>{},chatPanelOpen:n,onToggleChatPanel:()=>t(!n),messages:[],inputValue:o,onInputChange:a,onSubmit:()=>a(""),suggestions:["この図を解説して","この数式の意味は？"],children:e.jsx(b,{})})}const k={render:()=>e.jsx(Ce,{})};function ve(){const[n,t]=r.useState(!0),[o,a]=r.useState("");return e.jsx(d,{title:"第2回: Transformer アーキテクチャ / lecture_slides.pdf",onClose:()=>{},currentPage:1,totalPages:42,onPrevPage:()=>{},onNextPage:()=>{},chatPanelOpen:n,onToggleChatPanel:()=>t(!n),messages:[],inputValue:o,onInputChange:a,onSubmit:()=>a(""),suggestions:["この講義を要約して","重要なポイントは？","演習問題を出して"],onNewChat:()=>{},chats:[{id:"1",title:"Transformerの仕組みについて"},{id:"2",title:"Attentionの計算方法"}],allChats:[{id:"1",title:"Transformerの仕組みについて"},{id:"2",title:"Attentionの計算方法"},{id:"3",title:"Self-Attentionの直感的理解"},{id:"4",title:"Multi-Head Attentionとは"}],children:e.jsx(b,{})})}const O={render:()=>e.jsx(ve,{})};function Se(){const[n,t]=r.useState(!0),[o,a]=r.useState("");return e.jsx(d,{title:"第3回: ニューラルネットワーク入門 / attention_mechanism.pdf",onClose:()=>{},currentPage:5,totalPages:12,chatPanelOpen:n,onToggleChatPanel:()=>t(!n),messages:F.slice(0,1),isLoading:!0,inputValue:o,onInputChange:a,onSubmit:()=>a(""),children:e.jsx(b,{})})}const A={render:()=>e.jsx(Se,{})};function Pe(){const[n,t]=r.useState(!0),[o,a]=r.useState("");return e.jsx(d,{title:"第3回: ニューラルネットワーク入門 / attention_mechanism.pdf",onClose:()=>{},currentPage:3,totalPages:12,chatPanelOpen:n,onToggleChatPanel:()=>t(!n),messages:F,error:"メッセージの送信に失敗しました。もう一度お試しください。",inputValue:o,onInputChange:a,onSubmit:()=>a(""),...U,children:e.jsx(b,{})})}const _={render:()=>e.jsx(Pe,{})};function je(){const[n,t]=r.useState(!0),[o,a]=r.useState("");return e.jsx(d,{title:"Attention Is All You Need",onClose:()=>{},chatPanelOpen:n,onToggleChatPanel:()=>t(!n),messages:[],inputValue:o,onInputChange:a,onSubmit:()=>a(""),children:e.jsx("div",{className:"flex h-full items-center justify-center text-muted-foreground",children:e.jsx("p",{children:"外部コンテンツ埋め込み領域"})})})}const N={render:()=>e.jsx(je,{})},H="https://colab.research.google.com/drive/1ud1Qqea58a_dstGbiPvdOSFh90n2x0IU",K="https://drive.google.com/drive/my-drive";function Be(){return e.jsx("div",{className:"flex h-full items-center justify-center text-muted-foreground",children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"mb-2 text-4xl",children:"📓"}),e.jsx("p",{children:"ノートブックビューア領域"}),e.jsx("p",{className:"mt-1 text-xs",children:"第3回演習_Transformer実装.ipynb"})]})})}function G({href:n,label:t,icon:o}){return e.jsxs(ne,{children:[e.jsx(ae,{asChild:!0,children:e.jsx("a",{href:n,target:"_blank",rel:"noopener noreferrer","aria-label":t,className:"p-2 text-secondary-foreground transition-colors hover:text-foreground tap-target",children:o})}),e.jsx(oe,{children:t})]})}function Y({colabOpened:n}){const[t,o]=r.useState(!1),[a,s]=r.useState("");return e.jsx(d,{onClose:()=>{},headerActions:n?e.jsxs(e.Fragment,{children:[e.jsx(G,{href:H,label:"Colab で開く",icon:e.jsx(Q,{className:"size-4"})}),e.jsx(G,{href:K,label:"マイドライブを開く",icon:e.jsx(ye,{className:"size-4"})})]}):void 0,headerStandaloneActions:n?void 0:e.jsx(te,{variant:"outline",size:"sm",asChild:!0,children:e.jsxs("a",{href:H,target:"_blank",rel:"noopener noreferrer",children:[e.jsx(Q,{className:"size-4"}),"Colab で開く"]})}),chatPanelOpen:t,onToggleChatPanel:()=>o(!t),messages:[],inputValue:a,onInputChange:s,onSubmit:()=>s(""),children:e.jsx(Be,{})})}const w={render:()=>e.jsx(Y,{colabOpened:!1}),play:async({canvas:n})=>{const t=n.getByRole("link",{name:"Colab で開く"});await l(t).toHaveAttribute("href",H),await l(t).toHaveAttribute("target","_blank")}},C={render:()=>e.jsx(Y,{colabOpened:!0}),play:async({canvas:n})=>{const t=n.getByRole("link",{name:"Colab で開く"});await l(t).toHaveAttribute("href",H);const o=n.getByRole("link",{name:"マイドライブを開く"});await l(o).toHaveAttribute("href",K),await l(o).toHaveAttribute("target","_blank"),await c.hover(o),await l(await y(document.body).findByRole("tooltip")).toHaveTextContent("マイドライブを開く")}},v={globals:{viewport:{value:"iphoneSE"}},render:()=>e.jsx($,{})};function J({saveFails:n=!1}){const[t,o]=r.useState(!0),[a,s]=r.useState(""),[i,p]=r.useState([{id:"1",title:"Transformerの仕組みについて"},{id:"2",title:"Attentionの計算方法"}]);return e.jsx(d,{onClose:()=>{},currentPage:1,totalPages:42,chatPanelOpen:t,onToggleChatPanel:()=>o(!t),messages:[{id:"rename-user",role:"user",content:"この教材の要点を教えて"}],inputValue:a,onInputChange:s,onSubmit:()=>s(""),onNewChat:()=>{},chats:i,allChats:i,onRenameChat:async(m,u)=>{if(n)throw new Error("rename failed");p(g=>g.map(f=>f.id===m.id?{...f,title:u}:f))},children:e.jsx(b,{})})}const X=[{id:"1",role:"user",content:"この教材の Attention 機構について質問があります"},{id:"2",role:"assistant",content:"Attention は入力シーケンスの各要素間の関連度を計算し、重要な情報に焦点を当てる仕組みです。",feedback:"good",citations:[{title:"attention_mechanism.pdf",excerpt:"Attention(Q, K, V) = softmax(QK^T / √d_k)V",materialId:"mat-1",documentType:"file",pageNumber:7}]},{id:"instructor-question-sent-iq-1",role:"instructor_question_status",content:"",instructorQuestionStatus:"sent",instructorQuestionId:"iq-1"}];function Re(){const[n,t]=r.useState(!0),[o,a]=r.useState(""),[s,i]=r.useState("good"),[p,m]=r.useState(null);return e.jsx(d,{onClose:()=>{},currentPage:7,totalPages:12,chatPanelOpen:n,onToggleChatPanel:()=>t(!n),messages:X.map(u=>u.id==="2"?{...u,feedback:s}:u),inputValue:o,onInputChange:a,onSubmit:()=>a(""),onFeedback:(u,g)=>i(g),onCitationClick:()=>{},instructorQuestion:{canAskInstructor:!0,scopeLabel:"第3回: ニューラルネットワーク入門",openForMessageId:p,onOpenChange:(u,g)=>m(g?u:null),onSubmit:()=>m(null)},instructorQuestionDetail:{open:!1,onOpenChange:()=>{},detail:null,onOpen:()=>{}},children:e.jsx(b,{})})}const E={render:()=>e.jsx(J,{}),play:async({canvas:n})=>{await c.click(n.getByRole("button",{name:"チャット履歴"}));const t=y(document.body),a=t.getByRole("button",{name:"Transformerの仕組みについて"}).closest(".group")?.getBoundingClientRect().height;await l(a).toBeGreaterThan(0),await c.click(t.getAllByRole("button",{name:/その他の操作/})[0]),await c.click(t.getByRole("menuitem",{name:"名前を変更"}));const s=t.getByRole("textbox",{name:/の名前を変更$/});await l(s.closest(".group")?.getBoundingClientRect().height).toBe(a),await l(s).toHaveStyle({boxShadow:"none"}),await l(s).toHaveClass("selection:bg-muted-foreground/25","selection:text-foreground"),await c.clear(s),await c.type(s,"Attentionの復習{enter}");const i=t.getByRole("button",{name:"Attentionの復習"});await we(()=>l(i).toHaveFocus()),await l(i).toHaveStyle({outlineStyle:"none",textDecorationLine:"none"})}},T={render:()=>e.jsx(J,{saveFails:!0}),play:async({canvas:n})=>{const t=y(document.body);await c.click(n.getByRole("button",{name:"チャット履歴"})),await c.click(t.getAllByRole("button",{name:/その他の操作/})[0]),await c.click(t.getByRole("menuitem",{name:"名前を変更"}));const o=t.getByRole("textbox",{name:/の名前を変更$/});await c.clear(o),await c.type(o,"保存に失敗する名前{enter}");const a=await t.findByRole("dialog",{name:"操作を完了できませんでした"});await c.click(y(a).getByRole("button",{name:"閉じる"})),await l(t.getByRole("textbox",{name:/の名前を変更$/})).toHaveValue("保存に失敗する名前")}},I={render:()=>e.jsx(Re,{}),play:async({canvas:n})=>{const t=n.getByRole("button",{name:"Bad"});await c.click(t),await l(t).toHaveAttribute("aria-pressed","true"),await c.click(n.getByRole("button",{name:"講師にも質問する"})),await l(y(document.body).getByText("講師に質問する")).toBeVisible()}};function ke(){const[n,t]=r.useState(!0),[o,a]=r.useState(!0),[s,i]=r.useState("");return e.jsx(d,{onClose:()=>{},currentPage:7,totalPages:12,chatPanelOpen:n,onToggleChatPanel:()=>t(!n),messages:X,inputValue:s,onInputChange:i,onSubmit:()=>i(""),instructorQuestionDetail:{open:o,onOpenChange:a,onOpen:()=>a(!0),detail:{id:"iq-1",status:"answered",scopeLabel:"第3回: ニューラルネットワーク入門",question:"Attention の計算量が系列長の 2 乗になる理由が分かりません。",answer:"すべての要素同士の関連度を計算するため、系列長 n に対して n × n の組み合わせが必要になります。"}},children:e.jsx(b,{})})}const L={render:()=>e.jsx(ke,{}),play:async()=>{const n=y(document.body),t=n.getByRole("dialog",{name:"講師への質問"});await l(y(t).getByText("講師からの回答")).toBeVisible(),await c.click(y(t).getByRole("button",{name:"閉じる"})),await l(n.queryByRole("dialog",{name:"講師への質問"})).not.toBeInTheDocument()}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <WithChatPanelStory />
}`,...R.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <PanelClosedStory />
}`,...k.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <EmptyChatStory />
}`,...O.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <LoadingStory />
}`,...A.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <WithErrorStory />
}`,..._.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <NoPaginationStory />
}`,...N.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <NotebookWithColabStory colabOpened={false} />,
  play: async ({
    canvas
  }) => {
    const colabLink = canvas.getByRole('link', {
      name: 'Colab で開く'
    });
    await expect(colabLink).toHaveAttribute('href', COLAB_URL);
    await expect(colabLink).toHaveAttribute('target', '_blank');
  }
}`,...w.parameters?.docs?.source},description:{story:"導線が「Colab で開く」1 つの間は、ペイン開閉のピルの左にラベル付きボタンで置いて何ができるか示す",...w.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <NotebookWithColabStory colabOpened={true} />,
  play: async ({
    canvas
  }) => {
    const colabLink = canvas.getByRole('link', {
      name: 'Colab で開く'
    });
    await expect(colabLink).toHaveAttribute('href', COLAB_URL);
    const googleDriveLink = canvas.getByRole('link', {
      name: 'マイドライブを開く'
    });
    await expect(googleDriveLink).toHaveAttribute('href', GOOGLE_DRIVE_URL);
    await expect(googleDriveLink).toHaveAttribute('target', '_blank');
    await userEvent.hover(googleDriveLink);
    // tooltip は portal で描画されるため document.body から探す
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent('マイドライブを開く');
  }
}`,...C.parameters?.docs?.source},description:{story:"一度 Colab を開くと「マイドライブを開く」が加わり、ヘッダーが混まないようどちらもアイコン + tooltip にする",...C.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  // iOS 固有の dvh・safe-area・仮想キーボードは Chromium で再現しないため、実挙動は iOS Simulator で確かめる
  globals: {
    viewport: {
      value: 'iphoneSE'
    }
  },
  render: () => <WithChatPanelStory />
}`,...v.parameters?.docs?.source},description:{story:"モバイル幅（iPhone SE）ではチャットパネルが全高の overlay として教材に重なる",...v.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <RenameChatStory />,
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'チャット履歴'
    }));
    const page = within(document.body);
    const initialRow = page.getByRole('button', {
      name: 'Transformerの仕組みについて'
    }).closest('.group');
    const initialRowHeight = initialRow?.getBoundingClientRect().height;
    await expect(initialRowHeight).toBeGreaterThan(0);
    await userEvent.click(page.getAllByRole('button', {
      name: /その他の操作/
    })[0]);
    await userEvent.click(page.getByRole('menuitem', {
      name: '名前を変更'
    }));
    const input = page.getByRole('textbox', {
      name: /の名前を変更$/
    });
    await expect(input.closest('.group')?.getBoundingClientRect().height).toBe(initialRowHeight);
    await expect(input).toHaveStyle({
      boxShadow: 'none'
    });
    await expect(input).toHaveClass('selection:bg-muted-foreground/25', 'selection:text-foreground');
    await userEvent.clear(input);
    await userEvent.type(input, 'Attentionの復習{enter}');
    const titleButton = page.getByRole('button', {
      name: 'Attentionの復習'
    });
    await waitFor(() => expect(titleButton).toHaveFocus());
    await expect(titleButton).toHaveStyle({
      outlineStyle: 'none',
      textDecorationLine: 'none'
    });
  }
}`,...E.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <RenameChatStory saveFails />,
  play: async ({
    canvas
  }) => {
    const page = within(document.body);
    await userEvent.click(canvas.getByRole('button', {
      name: 'チャット履歴'
    }));
    await userEvent.click(page.getAllByRole('button', {
      name: /その他の操作/
    })[0]);
    await userEvent.click(page.getByRole('menuitem', {
      name: '名前を変更'
    }));
    const input = page.getByRole('textbox', {
      name: /の名前を変更$/
    });
    await userEvent.clear(input);
    await userEvent.type(input, '保存に失敗する名前{enter}');
    const dialog = await page.findByRole('dialog', {
      name: '操作を完了できませんでした'
    });
    await userEvent.click(within(dialog).getByRole('button', {
      name: '閉じる'
    }));
    await expect(page.getByRole('textbox', {
      name: /の名前を変更$/
    })).toHaveValue('保存に失敗する名前');
  }
}`,...T.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <WithMessageActionsStory />,
  play: async ({
    canvas
  }) => {
    const badButton = canvas.getByRole('button', {
      name: 'Bad'
    });
    await userEvent.click(badButton);
    await expect(badButton).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(canvas.getByRole('button', {
      name: '講師にも質問する'
    }));
    await expect(within(document.body).getByText('講師に質問する')).toBeVisible();
  }
}`,...I.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <InstructorQuestionDetailStory />,
  play: async () => {
    const body = within(document.body);
    const dialog = body.getByRole('dialog', {
      name: '講師への質問'
    });
    await expect(within(dialog).getByText('講師からの回答')).toBeVisible();
    await userEvent.click(within(dialog).getByRole('button', {
      name: '閉じる'
    }));
    await expect(body.queryByRole('dialog', {
      name: '講師への質問'
    })).not.toBeInTheDocument();
  }
}`,...L.parameters?.docs?.source}}};const Wt=["WithChatPanel","PanelClosed","EmptyChat","Loading","WithError","NoPagination","NotebookWithColabAction","NotebookWithGoogleDriveLink","Mobile","RenameChat","RenameChatSaveFailure","WithMessageActions","WithInstructorQuestionDetail"];export{O as EmptyChat,A as Loading,v as Mobile,N as NoPagination,w as NotebookWithColabAction,C as NotebookWithGoogleDriveLink,k as PanelClosed,E as RenameChat,T as RenameChatSaveFailure,R as WithChatPanel,_ as WithError,L as WithInstructorQuestionDetail,I as WithMessageActions,Wt as __namedExportsOrder,Dt as default};
