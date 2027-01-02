import{j as t}from"./iframe-D4esBrP6.js";import{B as s}from"./button-BjopMpii.js";import{T as n,a as p,b as l}from"./tooltip-DyE01Z9q.js";import{D as d}from"./download-NblHVu-k.js";import"./preload-helper-PPVm8Dsz.js";import"./index-rK53Agc3.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./index-DW1VGPwX.js";import"./index-DF9zstAl.js";import"./index-BgtONXyl.js";import"./index-D-xabJMa.js";import"./index-BfP618pn.js";import"./index-Da2xsgK7.js";import"./index-CDn3cvVp.js";import"./index-Lk9JWtHV.js";import"./createLucideIcon-DWC-yVsZ.js";const{expect:c,userEvent:m,within:g}=__STORYBOOK_MODULE_TEST__,L={title:"Components/ui/Tooltip",component:n,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"ボタンや省略された文字の意味を、カーソルを乗せるかキーボードで選んだときに短く補う。"}}},args:{defaultOpen:!0}},u=["top","right","bottom","left"],e={args:{defaultOpen:!1},render:o=>t.jsxs(n,{...o,children:[t.jsx(p,{asChild:!0,children:t.jsx(s,{variant:"ghost",size:"icon","aria-label":"ダウンロード",children:t.jsx(d,{})})}),t.jsx(l,{children:"ダウンロード"})]}),play:async({canvas:o})=>{await m.hover(o.getByRole("button",{name:"ダウンロード"})),await c(await g(document.body).findByRole("tooltip")).toHaveTextContent("ダウンロード")}},r={render:o=>t.jsxs(n,{...o,children:[t.jsx(p,{asChild:!0,children:t.jsx(s,{variant:"outline",children:"質問できない教材"})}),t.jsx(l,{children:"この教材は文字を読み取れなかったため、内容についての質問には答えられません。教材を開いて読むことはできます。"})]})},i={render:o=>t.jsx("div",{className:"grid grid-cols-2 gap-x-32 gap-y-20 px-24 py-16",children:u.map(a=>t.jsxs(n,{...o,children:[t.jsx(p,{asChild:!0,children:t.jsx(s,{variant:"outline",children:a})}),t.jsx(l,{side:a,children:"補足の説明"})]},a))})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: false
  },
  render: args => <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="ダウンロード">
          <Download />
        </Button>
      </TooltipTrigger>
      <TooltipContent>ダウンロード</TooltipContent>
    </Tooltip>,
  play: async ({
    canvas
  }) => {
    await userEvent.hover(canvas.getByRole('button', {
      name: 'ダウンロード'
    }));
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent('ダウンロード');
  }
}`,...e.parameters?.docs?.source},description:{story:"アイコンだけのボタンの操作を言葉で補う。",...e.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="outline">質問できない教材</Button>
      </TooltipTrigger>
      <TooltipContent>
        この教材は文字を読み取れなかったため、内容についての質問には答えられません。教材を開いて読むことはできます。
      </TooltipContent>
    </Tooltip>
}`,...r.parameters?.docs?.source},description:{story:"長い文は一定の幅で折り返す。",...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div className="grid grid-cols-2 gap-x-32 gap-y-20 px-24 py-16">
      {SIDES.map(side => <Tooltip key={side} {...args}>
          <TooltipTrigger asChild>
            <Button variant="outline">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>補足の説明</TooltipContent>
        </Tooltip>)}
    </div>
}`,...i.parameters?.docs?.source},description:{story:"まわりの部品を隠さない向きを選ぶ。",...i.parameters?.docs?.description}}};const z=["IconButton","LongText","Sides"];export{e as IconButton,r as LongText,i as Sides,z as __namedExportsOrder,L as default};
