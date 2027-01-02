import{j as e,r as m}from"./iframe-CJkida47.js";import{I as a}from"./InstructorQuestionDetailPanel-DkM3Ajir.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BoYMaS4N.js";import"./index-Lv_acKYz.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./chat-markdown-CRvSy3YJ.js";import"./react-error-boundary-XD-cEbmP.js";import"./messages-BF4cNboF.js";import"./createLucideIcon-Dqhj70DO.js";import"./check-oqbnhOVh.js";import"./copy-B4DFOebc.js";import"./overlay-panel-CmC6Y7w4.js";import"./index-BkSrsIGj.js";import"./index-lUEZ7xK5.js";import"./index-C-gllhEE.js";import"./index-iMUnvLDN.js";import"./index-C_FuESZo.js";import"./index-C7cbvsoY.js";import"./index-B8-mDPTj.js";import"./index-DiRze4E6.js";import"./content-locale-Ck6mNR4E.js";import"./useMediaQuery-BHbH-n98.js";import"./x-CO7q0cJa.js";const n={id:"esc-1",status:"answered",scopeLabel:"LLM講座 2026 Spring / 第3回",question:"Attention機構について教えてください",answer:`良い質問ですね。AI の説明に補足します。

QK^T を √d_k で割るのは、次元 d_k が大きいほど内積の分散が大きくなり、softmax が極端に尖って勾配が消えやすくなるためです。スケーリングで分散を 1 程度に保ち、学習を安定させています。

講義スライド p.12 の数値例も併せて確認してみてください。`},d={id:"esc-2",status:"open",scopeLabel:"LLM講座 2026 Spring / 第5回",question:"誤差逆伝播の導出がよく分かりません"},P={title:"Components/chat/InstructorQuestionDetailPanel",component:a,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"講師とのやりとりの詳細パネル。lg+ はスレッドの右に並べ、<lg は overlay として重ねる。"}}}};function s({detail:i}){const[p,c]=m.useState(!0);return e.jsxs("div",{className:"flex h-screen bg-background",children:[e.jsx("div",{className:"flex flex-1 items-center justify-center",children:e.jsx("p",{className:"text-sm text-muted-foreground",children:"スレッド本体（左カラム）"})}),e.jsx(a,{open:p,onOpenChange:c,detail:i})]})}const r={render:()=>e.jsx(s,{detail:n})},t={render:()=>e.jsx(s,{detail:d})},o={globals:{viewport:{value:"iphoneSE"}},render:()=>e.jsx(s,{detail:n})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <Harness detail={ANSWERED} />
}`,...r.parameters?.docs?.source},description:{story:"回答済み: 講師の回答（Markdown）を表示する。lg+ ではスレッドの右に並ぶインライン側パネル。",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Harness detail={WAITING} />
}`,...t.parameters?.docs?.source},description:{story:"回答待ち: まだ回答が来ていない。回答欄は点線のプレースホルダを出す。",...t.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  // autodocs はデスクトップ幅で描画するため、overlay は Canvas で確認する
  globals: {
    viewport: {
      value: 'iphoneSE'
    }
  },
  render: () => <Harness detail={ANSWERED} />
}`,...o.parameters?.docs?.source},description:{story:"モバイル幅（iPhone SE）では横に並べる余地がないので overlay として重ねる",...o.parameters?.docs?.description}}};const Q=["Answered","Waiting","Mobile"];export{r as Answered,o as Mobile,t as Waiting,Q as __namedExportsOrder,P as default};
