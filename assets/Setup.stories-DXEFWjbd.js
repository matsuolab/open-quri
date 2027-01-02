import{D as m,c as s,S as p}from"./DesktopSetupPage-CSZsfpDC.js";import"./iframe-DHkqJden.js";import"./preload-helper-PPVm8Dsz.js";import"./queryClient-8bVMNsf4.js";import"./useQuery-DqGmeINH.js";import"./button-CvPvO1Kb.js";import"./index-DacjWEAe.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./dialog-D6Sl1ORo.js";import"./index-C2M3W7oV.js";import"./index-0EQ4PyPE.js";import"./index-DsQ9iTNx.js";import"./index-qeT7XyoZ.js";import"./index-DoSCUcdd.js";import"./index-IzyCG3mv.js";import"./index-CONZhxoD.js";import"./x-Dih16JSO.js";import"./createLucideIcon-CHPl9Gm1.js";import"./collapsible-CHViRObS.js";import"./chevron-right-CwsetQcY.js";import"./badge-BYWUGoJc.js";import"./card-LyHb99_z.js";import"./input-BGCdvWbm.js";import"./label-Sxv0rs7u.js";import"./index-Bp5MZ_ix.js";import"./check-D17rWlVm.js";import"./copy-BB24KU98.js";import"./index-Dk7fjoZt.js";import"./index-CfxRpwbJ.js";import"./circle-Bn_pRkzw.js";import"./sun-Dqg1LjWb.js";import"./circle-user-CKErgRuI.js";const{expect:a,screen:e,userEvent:c}=__STORYBOOK_MODULE_TEST__,Y={title:"Components/desktop-setup/Setup",component:m,parameters:{layout:"fullscreen",docs:{description:{component:"デスクトップアプリを初めて起動したときの準備。Quriへのログイン、AIへの接続の順に1つずつ見せます。"}}},args:{page:"setup",bridge:s(p.signedOut)}},t={},r={play:async()=>{await c.click(await e.findByRole("button",{name:"ブラウザでログイン"})),await a(e.getByText(/QURI-1234 であることを確かめて/)).toBeVisible()}},i={args:{bridge:s(p.signedIn)}},o={args:{bridge:s(p.signedIn)},play:async()=>{await c.click(await e.findByRole("button",{name:"ブラウザでサインイン"})),await a(e.getByRole("button",{name:"URLをコピー"})).toBeVisible(),await a(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth)}},n={args:{bridge:s(p.signedIn)},play:async()=>{await c.click(await e.findByRole("radio",{name:"OpenAIのAPIキー"})),await a(e.getByLabelText("APIキー")).toBeVisible()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source},description:{story:"1つめの手順。",...t.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source},description:{story:"2つめの手順で、APIキーを選んだとき。",...n.parameters?.docs?.description}}};const j=["SignInToQuri","WaitingForQuriSignIn","ConnectToAi","WaitingForChatGptSignIn","ConnectWithApiKey"];export{i as ConnectToAi,n as ConnectWithApiKey,t as SignInToQuri,o as WaitingForChatGptSignIn,r as WaitingForQuriSignIn,j as __namedExportsOrder,Y as default};
