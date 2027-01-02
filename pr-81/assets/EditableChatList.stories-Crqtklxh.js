import{j as d,r as C}from"./iframe-D4esBrP6.js";import{E as R}from"./editable-chat-list-BS9rPjD9.js";import{a as u}from"./mock-sidebar-data-DaIFAksF.js";import{r as B}from"./rename-first-chat-CW12ubiW.js";import"./preload-helper-PPVm8Dsz.js";import"./messages-CgXvzkt-.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./dropdown-menu-CMVFvklF.js";import"./index-DW1VGPwX.js";import"./index-rK53Agc3.js";import"./index-BgtONXyl.js";import"./index-D-xabJMa.js";import"./index-BfP618pn.js";import"./index-DboZQi_9.js";import"./index-Da2xsgK7.js";import"./index-DF9zstAl.js";import"./index-1iffYSgr.js";import"./index-CDn3cvVp.js";import"./index-Lk9JWtHV.js";import"./chevron-right-Cv2CQAOr.js";import"./createLucideIcon-DWC-yVsZ.js";import"./check-C8mrG9nO.js";import"./button-BjopMpii.js";import"./index-BP1BFjtu.js";import"./dialog-D8cIHVzj.js";import"./index-Cb6E39yh.js";import"./x-BGiSmLNE.js";const{expect:w,fn:h,userEvent:t,within:b}=__STORYBOOK_MODULE_TEST__;function S({chats:e,onRenameChat:a,...p}){const[E,x]=C.useState(e);return d.jsx(R,{...p,chats:E,onRenameChat:a&&(async(g,y)=>{await a(g,y),x(v=>v.map(l=>l.id===g.id?{...l,title:y}:l))})})}const ee={title:"Components/ui/EditableChatList",component:R,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"チャットの履歴を並べ、選んで開いたり、その場で名前を変えたりする。"}}},args:{chats:u,onChatClick:h(),onRenameChat:h()},render:e=>d.jsx(S,{...e}),decorators:[e=>d.jsx("div",{className:"w-72",children:d.jsx(e,{})})]},r={},o={args:{variant:"sidebar",activeChatId:u[1].id}},n={args:{onRenameChat:void 0}},s={args:{chats:[{id:"long",title:"Self-Attention の計算手順と、Multi-Head にする理由を順番に教えて"},...u.slice(0,2)]}},i={play:async({canvas:e})=>{await t.click(e.getAllByRole("button",{name:/その他の操作/})[0]),await t.click(b(document.body).getByRole("menuitem",{name:"名前を変更"})),await w(e.getByRole("textbox",{name:/の名前を変更$/})).toHaveFocus()}},c={play:B},m={args:{onRenameChat:()=>Promise.reject(new Error("保存に失敗"))},play:async({canvas:e})=>{const a=b(document.body);await t.click(e.getAllByRole("button",{name:/その他の操作/})[0]),await t.click(a.getByRole("menuitem",{name:"名前を変更"}));const p=e.getByRole("textbox",{name:/の名前を変更$/});await t.clear(p),await t.type(p,"新しい名前{enter}"),await w(await a.findByRole("dialog",{name:"操作を完了できませんでした"})).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source},description:{story:"コースや講義の画面では、区切り線を入れて並べる。",...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'sidebar',
    activeChatId: mockChats[1].id
  }
}`,...o.parameters?.docs?.source},description:{story:"サイドメニューでは詰めて並べ、開いているチャットに背景を付ける。",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    onRenameChat: undefined
  }
}`,...n.parameters?.docs?.source},description:{story:"名前を変えられない場所では、操作のメニューを出さない。",...n.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    chats: [{
      id: 'long',
      title: 'Self-Attention の計算手順と、Multi-Head にする理由を順番に教えて'
    }, ...mockChats.slice(0, 2)]
  }
}`,...s.parameters?.docs?.source},description:{story:"長い題名は折り返さず、行の終わりで薄くして切る。",...s.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getAllByRole('button', {
      name: /その他の操作/
    })[0]);
    await userEvent.click(within(document.body).getByRole('menuitem', {
      name: '名前を変更'
    }));
    await expect(canvas.getByRole('textbox', {
      name: /の名前を変更$/
    })).toHaveFocus();
  }
}`,...i.parameters?.docs?.source},description:{story:"メニューから名前を変えると、その行が入力欄に変わる。",...i.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: renameFirstChat
}`,...c.parameters?.docs?.source},description:{story:"Enter で確定すると、新しい名前が一覧に反映される。",...c.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    onRenameChat: () => Promise.reject(new Error('保存に失敗'))
  },
  play: async ({
    canvas
  }) => {
    const page = within(document.body);
    await userEvent.click(canvas.getAllByRole('button', {
      name: /その他の操作/
    })[0]);
    await userEvent.click(page.getByRole('menuitem', {
      name: '名前を変更'
    }));
    const input = canvas.getByRole('textbox', {
      name: /の名前を変更$/
    });
    await userEvent.clear(input);
    await userEvent.type(input, '新しい名前{enter}');
    await expect(await page.findByRole('dialog', {
      name: '操作を完了できませんでした'
    })).toBeVisible();
  }
}`,...m.parameters?.docs?.source},description:{story:"保存に失敗したら知らせ、入力した名前は残す。",...m.parameters?.docs?.description}}};const te=["History","Sidebar","WithoutRename","LongTitle","Editing","Rename","RenameFailure"];export{i as Editing,r as History,s as LongTitle,c as Rename,m as RenameFailure,o as Sidebar,n as WithoutRename,te as __namedExportsOrder,ee as default};
