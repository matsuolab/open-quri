import{D as m,c as s,S as p}from"./DesktopSetupPage-B49BP-rF.js";import"./iframe-CjnsJ6vJ.js";import"./preload-helper-PPVm8Dsz.js";import"./queryClient-C7NlC0cz.js";import"./useQuery-pVOGLWJv.js";import"./button-B7qJvN1w.js";import"./index-BQ8aFY-R.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./dialog-BQQU2Lgc.js";import"./index-D-nPsIZY.js";import"./index-CHQ1PhFY.js";import"./index-Cg4NE3t_.js";import"./index-D5Dsujva.js";import"./index-C5Sc1Fkz.js";import"./index-D1_pjeFy.js";import"./index-CUg9tgcs.js";import"./x-DEMONaGn.js";import"./createLucideIcon-CkxfydmV.js";import"./collapsible-Dl7i9GL1.js";import"./chevron-right-BMdUZMS_.js";import"./badge-Bdz9Orrv.js";import"./card-CZMhiQd_.js";import"./input-BlG4yV6L.js";import"./label-Czvlkvnv.js";import"./index-AR5RMb_Q.js";import"./check-CziSgWX1.js";import"./copy-BYlIPihC.js";import"./index-BiZD26Vn.js";import"./index-C5w4HPoo.js";import"./circle-DnaRMTPP.js";import"./sun-D3Rl2Q2B.js";import"./circle-user-BfKJurW6.js";const{expect:a,screen:e,userEvent:c}=__STORYBOOK_MODULE_TEST__,Y={title:"Components/desktop-setup/Setup",component:m,parameters:{layout:"fullscreen",docs:{description:{component:"デスクトップアプリを初めて起動したときの準備。Quriへのログイン、AIへの接続の順に1つずつ見せます。"}}},args:{page:"setup",bridge:s(p.signedOut)}},t={},r={play:async()=>{await c.click(await e.findByRole("button",{name:"ブラウザでログイン"})),await a(e.getByText(/QURI-1234 であることを確かめて/)).toBeVisible()}},i={args:{bridge:s(p.signedIn)}},o={args:{bridge:s(p.signedIn)},play:async()=>{await c.click(await e.findByRole("button",{name:"ブラウザでサインイン"})),await a(e.getByRole("button",{name:"URLをコピー"})).toBeVisible(),await a(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth)}},n={args:{bridge:s(p.signedIn)},play:async()=>{await c.click(await e.findByRole("radio",{name:"OpenAIのAPIキー"})),await a(e.getByLabelText("APIキー")).toBeVisible()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source},description:{story:"1つめの手順。",...t.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
