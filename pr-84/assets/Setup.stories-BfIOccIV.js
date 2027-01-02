import{D as m,c as s,S as c}from"./DesktopSetupPage-DMG68xC3.js";import"./iframe-yaa_XYBn.js";import"./preload-helper-PPVm8Dsz.js";import"./useQuery-2oeGoV-i.js";import"./button-CvtX1Q2V.js";import"./index-ERPzuE5B.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./dialog-CvWFKzA1.js";import"./index-Cz4XiuLz.js";import"./index-CNt785vw.js";import"./index-BPDGMhgH.js";import"./index-Cu76C-1-.js";import"./index-CoNpeXhk.js";import"./index-BUgCHebE.js";import"./index-yBcfaKGx.js";import"./x-C0uJEa3I.js";import"./createLucideIcon-BkxA3my9.js";import"./collapsible-jjYUSiVk.js";import"./chevron-right-NmCeMic-.js";import"./badge-yDGKtTB5.js";import"./card-CkSeSzhq.js";import"./input-DW3R8VMN.js";import"./label-D9dPYuth.js";import"./index-EzJ8t4EI.js";import"./check-Yvw6KX4Q.js";import"./copy-DeIMi2o3.js";import"./index-hEWvOI2p.js";import"./index-Doo5WmaV.js";import"./circle-Dj3VKQhP.js";import"./sun-Cf-RzszY.js";import"./circle-user-D_R6ZR80.js";const{expect:a,screen:e,userEvent:p}=__STORYBOOK_MODULE_TEST__,M={title:"Components/desktop-setup/Setup",component:m,parameters:{layout:"fullscreen",docs:{description:{component:"デスクトップアプリを初めて起動したときの準備。Quriへのログイン、AIへの接続の順に1つずつ見せます。"}}},args:{page:"setup",bridge:s(c.signedOut)}},t={},r={play:async()=>{await p.click(await e.findByRole("button",{name:"ブラウザでログイン"})),await a(e.getByText(/QURI-1234 であることを確かめて/)).toBeVisible()}},i={args:{bridge:s(c.signedIn)}},o={args:{bridge:s(c.signedIn)},play:async()=>{await p.click(await e.findByRole("button",{name:"ブラウザでサインイン"})),await a(e.getByRole("button",{name:"URLをコピー"})).toBeVisible(),await a(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth)}},n={args:{bridge:s(c.signedIn)},play:async()=>{await p.click(await e.findByRole("radio",{name:"OpenAIのAPIキー"})),await a(e.getByLabelText("APIキー")).toBeVisible()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source},description:{story:"1つめの手順。",...t.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source},description:{story:"2つめの手順で、APIキーを選んだとき。",...n.parameters?.docs?.description}}};const Y=["SignInToQuri","WaitingForQuriSignIn","ConnectToAi","WaitingForChatGptSignIn","ConnectWithApiKey"];export{i as ConnectToAi,n as ConnectWithApiKey,t as SignInToQuri,o as WaitingForChatGptSignIn,r as WaitingForQuriSignIn,Y as __namedExportsOrder,M as default};
