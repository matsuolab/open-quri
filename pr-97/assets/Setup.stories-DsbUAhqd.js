import{D as m,c as s,S as p}from"./DesktopSetupPage-DDyqGzaX.js";import"./iframe-CJkida47.js";import"./preload-helper-PPVm8Dsz.js";import"./queryClient-BS_uLEKC.js";import"./useQuery-xHzWhQGN.js";import"./button-BoYMaS4N.js";import"./index-Lv_acKYz.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./dialog-B1viWIJT.js";import"./index-BkSrsIGj.js";import"./index-lUEZ7xK5.js";import"./index-C-gllhEE.js";import"./index-iMUnvLDN.js";import"./index-C_FuESZo.js";import"./index-C7cbvsoY.js";import"./index-B8-mDPTj.js";import"./index-DiRze4E6.js";import"./x-CO7q0cJa.js";import"./createLucideIcon-Dqhj70DO.js";import"./collapsible-B4xC7Uw3.js";import"./chevron-right-D0nXaMAF.js";import"./badge-BDYhkSD_.js";import"./card-DFDmFdd5.js";import"./input-pEpk-qOJ.js";import"./label-DhHrN2SM.js";import"./index-BYpK2aCF.js";import"./check-oqbnhOVh.js";import"./copy-B4DFOebc.js";import"./radio-group-DyT1oWRa.js";import"./index-Bxh-ijg9.js";import"./index-h1tf7OcD.js";import"./circle-Bdz7sStR.js";import"./sun-BLU8_Phw.js";import"./circle-user-BUHYt7oc.js";const{expect:a,screen:e,userEvent:c}=__STORYBOOK_MODULE_TEST__,z={title:"Components/desktop-setup/Setup",component:m,parameters:{layout:"fullscreen",docs:{description:{component:"デスクトップアプリを初めて起動したときの準備。Quriへのログイン、AIへの接続の順に1つずつ見せます。"}}},args:{page:"setup",bridge:s(p.signedOut)}},t={},r={play:async()=>{await c.click(await e.findByRole("button",{name:"ブラウザでログイン"})),await a(e.getByText(/QURI-1234 であることを確かめて/)).toBeVisible()}},i={args:{bridge:s(p.signedIn)}},o={args:{bridge:s(p.signedIn)},play:async()=>{await c.click(await e.findByRole("button",{name:"ブラウザでサインイン"})),await a(e.getByRole("button",{name:"URLをコピー"})).toBeVisible(),await a(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth)}},n={args:{bridge:s(p.signedIn)},play:async()=>{await c.click(await e.findByRole("radio",{name:"OpenAIのAPIキー"})),await a(e.getByLabelText("APIキー")).toBeVisible()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source},description:{story:"1つめの手順。",...t.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source},description:{story:"2つめの手順で、APIキーを選んだとき。",...n.parameters?.docs?.description}}};const H=["SignInToQuri","WaitingForQuriSignIn","ConnectToAi","WaitingForChatGptSignIn","ConnectWithApiKey"];export{i as ConnectToAi,n as ConnectWithApiKey,t as SignInToQuri,o as WaitingForChatGptSignIn,r as WaitingForQuriSignIn,H as __namedExportsOrder,z as default};
