import{j as e,r as m}from"./iframe-Cstp5glY.js";import{I as a}from"./InstructorQuestionDetailPanel-DyY2SpwM.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BjA1u0bf.js";import"./index-AHhJe-Fm.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./chat-markdown-C-3nvZRY.js";import"./react-error-boundary-B-obfMIQ.js";import"./messages-k5KilLzz.js";import"./createLucideIcon-D9kd9-RA.js";import"./check--ld89XBI.js";import"./copy-CwwdsGiz.js";import"./overlay-panel-BlWBIaDA.js";import"./index-Br2Rmvks.js";import"./index-BJ7Dd8N4.js";import"./index-CSYp3HRU.js";import"./index-Be5Pv0pa.js";import"./index-sDJ5x4_u.js";import"./index-BcmwTWQz.js";import"./index-CxZAA8ZL.js";import"./content-locale-W-EEZSzP.js";import"./useMediaQuery-uFPcGiuq.js";import"./x-CxfMOPvU.js";const n={id:"esc-1",status:"answered",scopeLabel:"LLM講座 2026 Spring / 第3回",question:"Attention機構について教えてください",answer:`良い質問ですね。AI の説明に補足します。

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
