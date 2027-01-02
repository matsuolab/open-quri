import{j as e,r as m}from"./iframe-DHkqJden.js";import{I as a}from"./InstructorQuestionDetailPanel-C-qvDbmR.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CvPvO1Kb.js";import"./index-DacjWEAe.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./chat-markdown-Bp850-0f.js";import"./react-error-boundary-dtEjsUvB.js";import"./messages-8zV2KSDU.js";import"./createLucideIcon-CHPl9Gm1.js";import"./check-D17rWlVm.js";import"./copy-BB24KU98.js";import"./overlay-panel-C1f4aPbe.js";import"./index-C2M3W7oV.js";import"./index-0EQ4PyPE.js";import"./index-DsQ9iTNx.js";import"./index-qeT7XyoZ.js";import"./index-DoSCUcdd.js";import"./index-IzyCG3mv.js";import"./index-CONZhxoD.js";import"./content-locale-xdgKtmqo.js";import"./useMediaQuery-ByIlH9TQ.js";import"./x-Dih16JSO.js";const n={id:"esc-1",status:"answered",scopeLabel:"LLM講座 2026 Spring / 第3回",question:"Attention機構について教えてください",answer:`良い質問ですね。AI の説明に補足します。

QK^T を √d_k で割るのは、次元 d_k が大きいほど内積の分散が大きくなり、softmax が極端に尖って勾配が消えやすくなるためです。スケーリングで分散を 1 程度に保ち、学習を安定させています。

講義スライド p.12 の数値例も併せて確認してみてください。`},d={id:"esc-2",status:"open",scopeLabel:"LLM講座 2026 Spring / 第5回",question:"誤差逆伝播の導出がよく分かりません"},O={title:"Components/chat/InstructorQuestionDetailPanel",component:a,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"講師とのやりとりの詳細パネル。lg+ はスレッドの右に並べ、<lg は overlay として重ねる。"}}}};function o({detail:i}){const[p,c]=m.useState(!0);return e.jsxs("div",{className:"flex h-screen bg-background",children:[e.jsx("div",{className:"flex flex-1 items-center justify-center",children:e.jsx("p",{className:"text-sm text-muted-foreground",children:"スレッド本体（左カラム）"})}),e.jsx(a,{open:p,onOpenChange:c,detail:i})]})}const r={render:()=>e.jsx(o,{detail:n})},t={render:()=>e.jsx(o,{detail:d})},s={globals:{viewport:{value:"iphoneSE"}},render:()=>e.jsx(o,{detail:n})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <Harness detail={ANSWERED} />
}`,...r.parameters?.docs?.source},description:{story:"回答済み: 講師の回答（Markdown）を表示する。lg+ ではスレッドの右に並ぶインライン側パネル。",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Harness detail={WAITING} />
}`,...t.parameters?.docs?.source},description:{story:"回答待ち: まだ回答が来ていない。回答欄は点線のプレースホルダを出す。",...t.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  // autodocs はデスクトップ幅で描画するため、overlay は Canvas で確認する
  globals: {
    viewport: {
      value: 'iphoneSE'
    }
  },
  render: () => <Harness detail={ANSWERED} />
}`,...s.parameters?.docs?.source},description:{story:"モバイル幅（iPhone SE）では横に並べる余地がないので overlay として重ねる",...s.parameters?.docs?.description}}};const P=["Answered","Waiting","Mobile"];export{r as Answered,s as Mobile,t as Waiting,P as __namedExportsOrder,O as default};
