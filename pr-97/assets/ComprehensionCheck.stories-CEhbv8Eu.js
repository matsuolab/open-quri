import{r as w,j as e}from"./iframe-CJkida47.js";import{B as N}from"./badge-BDYhkSD_.js";import{B as $}from"./button-BoYMaS4N.js";import{R as F,a as O}from"./radio-group-DyT1oWRa.js";import{u as f}from"./messages-BF4cNboF.js";import{C as T}from"./check-oqbnhOVh.js";import{X as U}from"./x-CO7q0cJa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Lv_acKYz.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./index-lUEZ7xK5.js";import"./index-iMUnvLDN.js";import"./index-C_FuESZo.js";import"./index-C7cbvsoY.js";import"./index-Bxh-ijg9.js";import"./index-B8-mDPTj.js";import"./index-h1tf7OcD.js";import"./circle-Bdz7sStR.js";import"./createLucideIcon-Dqhj70DO.js";function E({questions:s,skills:r,onAnswer:a,...t}){const n=f(),c=w.useId(),[i,l]=w.useState(null),k=s.findIndex(o=>o.answer===null),b=k===-1,d=b?s:s.slice(0,k+1);return e.jsxs("section",{"aria-label":n("comprehension_check_heading"),className:"flex flex-col divide-y divide-border rounded-lg border border-border bg-background px-4 text-sm",children:[e.jsx("p",{className:"py-4 font-medium",children:n("comprehension_check_heading")}),d.map((o,A)=>e.jsxs("section",{"aria-labelledby":`${c}-${o.id}-progress`,className:"flex flex-col gap-3 py-4",children:[e.jsx("p",{id:`${c}-${o.id}-progress`,className:"text-xs text-muted-foreground",children:n("comprehension_check_progress",{current:A+1,total:s.length})}),e.jsx("p",{id:`${c}-${o.id}-text`,dir:"auto",className:"leading-relaxed break-words",children:o.text}),o.answer===null?e.jsx(L,{question:o,labelId:`${c}-${o.id}-text`,onAnswer:(v,I)=>{l(v),a(v,I)},...t}):e.jsx(Q,{choices:o.choices,answer:o.answer,isJustAnswered:o.id===i})]},o.id)),b&&e.jsx(G,{questions:s,skills:r})]})}const S="unknown";function L({question:s,labelId:r,onAnswer:a,isAnswering:t,isAnswerError:n}){const c=f(),i=w.useId(),[l,k]=w.useState(""),b=[...s.choices.map((d,o)=>({value:String(o),label:d})),{value:S,label:c("comprehension_check_unknown")}];return e.jsxs(e.Fragment,{children:[e.jsx(F,{value:l,onValueChange:k,disabled:t,"aria-labelledby":r,className:"grid-cols-1",children:b.map(({value:d,label:o})=>e.jsxs("label",{htmlFor:`${i}-${d}`,className:"flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 hover:bg-secondary has-data-[state=checked]:border-primary",children:[e.jsx(O,{id:`${i}-${d}`,value:d,className:"mt-0.5 shrink-0"}),e.jsx("span",{dir:"auto",className:"min-w-0 break-words",children:o})]},d))}),e.jsxs("div",{className:"flex flex-wrap items-center justify-end gap-2",children:[n&&e.jsx("p",{role:"alert",className:"text-xs text-destructive",children:c("comprehension_check_answer_failed")}),e.jsx($,{size:"sm",disabled:l==="","aria-disabled":t,onClick:()=>{t||a(s.id,l===S?null:Number(l))},children:c("comprehension_check_answer_button")})]})]})}const K=s=>s?.focus({preventScroll:!0});function Q({choices:s,answer:r,isJustAnswered:a}){const t=f(),n=r.selected===r.correct,c=()=>n?t("comprehension_check_correct"):r.selected===null?t("comprehension_check_answered_unknown"):t("comprehension_check_incorrect");return e.jsxs(e.Fragment,{children:[e.jsx("output",{ref:a?K:void 0,tabIndex:-1,className:"block font-medium outline-none",children:c()}),e.jsx("ul",{className:"flex flex-col gap-2",children:s.map((i,l)=>e.jsx(z,{choice:i,isSelected:l===r.selected,isCorrect:l===r.correct},i))}),e.jsxs("div",{className:"flex flex-col gap-1 rounded-lg bg-muted p-3",children:[e.jsx("p",{className:"text-xs text-muted-foreground",children:t("comprehension_check_explanation")}),e.jsx("p",{dir:"auto",className:"leading-relaxed break-words whitespace-pre-wrap",children:r.explanation})]})]})}function z({choice:s,isSelected:r,isCorrect:a}){const t=f(),n=()=>t(r&&a?"comprehension_check_your_correct_answer":r?"comprehension_check_your_answer":"comprehension_check_correct_answer"),c=r||a,i=a?T:U;return e.jsxs("li",{className:`flex items-start gap-3 rounded-lg border p-3 ${a?"border-primary":"border-border"} ${c?"":"text-muted-foreground"}`,children:[e.jsx("span",{className:"mt-0.5 size-4 shrink-0",children:c&&e.jsx(i,{"aria-hidden":"true",className:"size-4"})}),e.jsxs("div",{className:"flex min-w-0 flex-1 flex-col gap-1",children:[e.jsx("span",{dir:"auto",className:"break-words",children:s}),c&&e.jsx("span",{className:"text-xs text-muted-foreground",children:n()})]})]})}function G({questions:s,skills:r}){const a=f(),t=s.filter(({answer:n})=>n!==null&&n.selected===n.correct).length;return e.jsxs("section",{"aria-label":a("comprehension_check_result"),className:"flex flex-col gap-3 py-4",children:[e.jsx("p",{className:"font-medium",children:a("comprehension_check_result_summary",{correct:t,total:s.length})}),e.jsx("ul",{className:"flex flex-col gap-2",children:r.map(n=>e.jsxs("li",{className:"flex items-start justify-between gap-3",children:[e.jsx("span",{dir:"auto",className:"min-w-0 break-words",children:n.name}),n.status==="can_do"?e.jsx(N,{children:a("comprehension_check_can_do")}):e.jsx(N,{variant:"outline",children:a("comprehension_check_not_yet")})]},n.id))}),e.jsx("p",{className:"text-xs text-muted-foreground",children:a("comprehension_check_can_do_rule")})]})}const{expect:R,fn:H,userEvent:y,within:B}=__STORYBOOK_MODULE_TEST__,j=[{id:"question-1",text:"手元のデータを学習用と検証用に分けるのは、何を知るためですか？",choices:["学習にかかる時間","学習に使っていないデータでの性能","学習データに含まれる間違いの数","必要なデータの量"],answer:null},{id:"question-2",text:"検証用データの結果を見ながら設定を何度も選び直すと、検証用データでの正解率はどうなりやすいですか？",choices:["本当の性能より高く出る","本当の性能より低く出る","何度選び直しても本当の性能と一致する"],answer:null},{id:"question-3",text:"学習データの正解率は99%、検証用データの正解率は62%でした。最も考えられるのはどれですか？",choices:["学習が足りていない","学習データに合わせすぎている","検証用データが学習に使われている"],answer:null}],M=[{correct:1,explanation:"学習に使ったデータなら、答えを覚えるだけでも正解できます。使っていないデータで測ると、初めて見るデータでの性能が分かります。"},{correct:0,explanation:"検証用データでたまたま良かった設定を選ぶことになるので、正解率は本当の性能より高く出やすくなります。最後の確認には、別に取っておいたデータを使います。"},{correct:1,explanation:"学習データだけで正解率が高いのは、そのデータに特有の特徴まで覚えたときに起きます。学習が足りないなら、学習データの正解率も低くなります。"}],V=[{id:"skill-1",name:"データを学習用と検証用に分ける理由を説明できる",status:"can_do"},{id:"skill-2",name:"正解率の差から、過学習かどうかを見分けられる",status:"not_yet"}],_=(s,r)=>({...j[s],answer:{selected:r,...M[s]}}),ue={title:"Components/comprehension-check/ComprehensionCheck",component:E,tags:["autodocs"],args:{questions:j,skills:V,onAnswer:H(),isAnswering:!1,isAnswerError:!1},decorators:[s=>e.jsxs("div",{className:"mx-auto flex max-w-2xl flex-col gap-4 p-4 text-sm",children:[e.jsx("p",{className:"self-end rounded-2xl bg-secondary px-4 py-2",children:"理解度を確かめて"}),e.jsx(s,{})]})]};function C(s){const[r,a]=w.useState(s.questions);return e.jsx(E,{...s,questions:r,onAnswer:(t,n)=>a(c=>c.map((i,l)=>i.id===t?_(l,n):i))})}const m={render:s=>e.jsx(C,{...s})},p={render:s=>e.jsx(C,{...s}),play:async({canvasElement:s})=>{const r=B(s);await y.click(r.getByRole("radio",{name:"分からない"})),await y.click(r.getByRole("button",{name:"回答"})),await R(r.getByRole("status")).toHaveTextContent("「分からない」と回答")}},u={args:{questions:[_(0,0),j[1],j[2]]}},x={args:{questions:[_(0,1),_(1,0),_(2,0)]}},h={args:{isAnswerError:!0},play:async({canvasElement:s})=>{const r=B(s);await y.click(r.getByRole("radio",{name:"学習にかかる時間"})),await R(r.getByRole("button",{name:"回答"})).toBeEnabled()}},g={args:{questions:[{id:"question-long",text:"学習用と検証用にデータを分けるときに使うのはどれですか？",choices:["sklearn.model_selection.train_test_split","sklearn.preprocessing.StandardScaler","sklearn.metrics.accuracy_score"],answer:null}]},globals:{viewport:{value:"mobile1"}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <AnswerableCheck {...args} />
}`,...m.parameters?.docs?.source},description:{story:"最初の問題。選んで「回答」を押すと、正誤と解説の下に次の問題が出て、最後に結果が出ます。",...m.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <AnswerableCheck {...args} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('radio', {
      name: '分からない'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: '回答'
    }));
    await expect(canvas.getByRole('status')).toHaveTextContent('「分からない」と回答');
  }
}`,...p.parameters?.docs?.source},description:{story:"答えが分からないときに、当てずっぽうで選ばずに答える。「まだ」の判定に偶然の正解を混ぜないための選択肢です。",...p.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    questions: [answer(0, 0), QUESTIONS[1], QUESTIONS[2]]
  }
}`,...u.parameters?.docs?.source},description:{story:"間違えた後。選んだ答えと正解を並べて見せ、解説を読んでから次の問題に進めます。",...u.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    questions: [answer(0, 1), answer(1, 0), answer(2, 0)]
  }
}`,...x.parameters?.docs?.source},description:{story:"全問に答えた後。正解した数だけでなく、どの知識・スキルが「まだ」なのかが分かります。",...x.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    isAnswerError: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('radio', {
      name: '学習にかかる時間'
    }));
    await expect(canvas.getByRole('button', {
      name: '回答'
    })).toBeEnabled();
  }
}`,...h.parameters?.docs?.source},description:{story:"回答を保存できなかったとき。選んだ答えは残り、もう一度「回答」を押せます。",...h.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    questions: [{
      id: 'question-long',
      text: '学習用と検証用にデータを分けるときに使うのはどれですか？',
      choices: ['sklearn.model_selection.train_test_split', 'sklearn.preprocessing.StandardScaler', 'sklearn.metrics.accuracy_score'],
      answer: null
    }]
  },
  globals: {
    viewport: {
      value: 'mobile1'
    }
  }
}`,...g.parameters?.docs?.source},description:{story:"コードの名前のように、途中に空白のない長い選択肢。狭い画面でも、途中で折り返して全体が読めます。",...g.parameters?.docs?.description}}};const xe=["Answerable","Unknown","Incorrect","Finished","AnswerFailed","LongChoice"];export{h as AnswerFailed,m as Answerable,x as Finished,u as Incorrect,g as LongChoice,p as Unknown,xe as __namedExportsOrder,ue as default};
