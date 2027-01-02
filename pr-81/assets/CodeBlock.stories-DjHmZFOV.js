import{j as t}from"./iframe-D4esBrP6.js";import{C as a}from"./code-block-BNRFAJNx.js";import"./preload-helper-PPVm8Dsz.js";import"./react-error-boundary-C51nS_2S.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-CgXvzkt-.js";import"./createLucideIcon-DWC-yVsZ.js";import"./check-C8mrG9nO.js";import"./copy-BlxLG9qb.js";const n=`import torch
import torch.nn.functional as F


def attention(q, k, v):
    """Scaled Dot-Product Attention"""
    scores = q @ k.transpose(-2, -1) / k.size(-1) ** 0.5
    return F.softmax(scores, dim=-1) @ v`,x={title:"Components/ui/CodeBlock",component:a,tags:["autodocs"],args:{code:n,language:"python"},decorators:[s=>t.jsx("div",{className:"chat-markdown w-[36rem] max-w-full",children:t.jsx(s,{})})],parameters:{docs:{description:{component:"回答に含まれるコードを、言語名とコピーのボタンを付けて見せる。"}}}},e={},o={args:{language:void 0,code:"Attention(Q, K, V) = softmax(QK^T / √d_k) V"}},r={args:{language:"bash",code:"python train.py --model transformer --layers 12 --heads 8 --hidden-size 768 --batch-size 64 --learning-rate 3e-4 --epochs 20"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source},description:{story:"言語が分かるコードには色を付ける。",...e.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    language: undefined,
    code: 'Attention(Q, K, V) = softmax(QK^T / √d_k) V'
  }
}`,...o.parameters?.docs?.source},description:{story:"言語の指定がないときは、色を付けずに見せる。",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    language: 'bash',
    code: 'python train.py --model transformer --layers 12 --heads 8 --hidden-size 768 --batch-size 64 --learning-rate 3e-4 --epochs 20'
  }
}`,...r.parameters?.docs?.source},description:{story:"長い行は折り返さず、枠の中で横に動かして読む。",...r.parameters?.docs?.description}}};const y=["Highlighted","WithoutLanguage","LongLine"];export{e as Highlighted,r as LongLine,o as WithoutLanguage,y as __namedExportsOrder,x as default};
