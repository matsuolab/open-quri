import{D as m,c as s,S as p}from"./DesktopSetupPage-DIwZl3T9.js";import"./iframe-Cstp5glY.js";import"./preload-helper-PPVm8Dsz.js";import"./queryClient-BSeUvV0x.js";import"./useQuery-G7fwqet7.js";import"./QueryErrorResetBoundary-BlwWUFTw.js";import"./button-BjA1u0bf.js";import"./index-AHhJe-Fm.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./dialog-Cq_aO3k0.js";import"./index-Br2Rmvks.js";import"./index-BJ7Dd8N4.js";import"./index-CSYp3HRU.js";import"./index-Be5Pv0pa.js";import"./index-sDJ5x4_u.js";import"./index-BcmwTWQz.js";import"./index-CxZAA8ZL.js";import"./x-CxfMOPvU.js";import"./createLucideIcon-D9kd9-RA.js";import"./collapsible-BQ6cDrRk.js";import"./chevron-right-B_X6UxEm.js";import"./badge-wDIxBtJO.js";import"./card-DG44UpWq.js";import"./input-DJVuyUxX.js";import"./label-2zd0t3FZ.js";import"./index-DcU2KvST.js";import"./check--ld89XBI.js";import"./copy-CwwdsGiz.js";import"./index-C2_H6osT.js";import"./index-DeS2FFVh.js";import"./circle-DrRkTLA2.js";import"./sun-Mezilk04.js";import"./circle-user-4yatgdVV.js";const{expect:a,screen:e,userEvent:c}=__STORYBOOK_MODULE_TEST__,j={title:"Components/desktop-setup/Setup",component:m,parameters:{layout:"fullscreen",docs:{description:{component:"デスクトップアプリを初めて起動したときの準備。Quriへのログイン、AIへの接続の順に1つずつ見せます。"}}},args:{page:"setup",bridge:s(p.signedOut)}},t={},r={play:async()=>{await c.click(await e.findByRole("button",{name:"ブラウザでログイン"})),await a(e.getByText(/QURI-1234 であることを確かめて/)).toBeVisible()}},i={args:{bridge:s(p.signedIn)}},o={args:{bridge:s(p.signedIn)},play:async()=>{await c.click(await e.findByRole("button",{name:"ブラウザでサインイン"})),await a(e.getByRole("button",{name:"URLをコピー"})).toBeVisible(),await a(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth)}},n={args:{bridge:s(p.signedIn)},play:async()=>{await c.click(await e.findByRole("radio",{name:"OpenAIのAPIキー"})),await a(e.getByLabelText("APIキー")).toBeVisible()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source},description:{story:"1つめの手順。",...t.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async () => {
    await userEvent.click(await screen.findByRole('button', {
      name: 'ブラウザでログイン'
    }));
    await expect(screen.getByText(/QURI-1234 であることを確かめて/)).toBeVisible();
  }
}`,...r.parameters?.docs?.source},description:{story:"ブラウザでの承認を待っているとき。ブラウザに出たコードと見比べられます。",...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    bridge: createDesktopBridge(SETUP_STATUS.signedIn)
  }
}`,...i.parameters?.docs?.source},description:{story:"2つめの手順。選んだ方法の操作だけを見せます。",...i.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    bridge: createDesktopBridge(SETUP_STATUS.signedIn)
  },
  play: async () => {
    await userEvent.click(await screen.findByRole('button', {
      name: 'ブラウザでサインイン'
    }));
    await expect(screen.getByRole('button', {
      name: 'URLをコピー'
    })).toBeVisible();
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  }
}`,...o.parameters?.docs?.source},description:{story:"2つめの手順で、ブラウザでのサインインを待っているとき。",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    bridge: createDesktopBridge(SETUP_STATUS.signedIn)
  },
  play: async () => {
    await userEvent.click(await screen.findByRole('radio', {
      name: 'OpenAIのAPIキー'
    }));
    await expect(screen.getByLabelText('APIキー')).toBeVisible();
  }
}`,...n.parameters?.docs?.source},description:{story:"2つめの手順で、APIキーを選んだとき。",...n.parameters?.docs?.description}}};const z=["SignInToQuri","WaitingForQuriSignIn","ConnectToAi","WaitingForChatGptSignIn","ConnectWithApiKey"];export{i as ConnectToAi,n as ConnectWithApiKey,t as SignInToQuri,o as WaitingForChatGptSignIn,r as WaitingForQuriSignIn,z as __namedExportsOrder,j as default};
