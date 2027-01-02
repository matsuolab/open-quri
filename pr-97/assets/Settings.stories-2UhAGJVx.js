import{D as S,I as B,c as l,S as y}from"./DesktopSetupPage-DDyqGzaX.js";import"./iframe-CJkida47.js";import"./preload-helper-PPVm8Dsz.js";import"./queryClient-BS_uLEKC.js";import"./useQuery-xHzWhQGN.js";import"./button-BoYMaS4N.js";import"./index-Lv_acKYz.js";import"./index-BP1BFjtu.js";import"./bundle-mjs-Bbg69IUi.js";import"./utils-DFkqoX9a.js";import"./dialog-B1viWIJT.js";import"./index-BkSrsIGj.js";import"./index-lUEZ7xK5.js";import"./index-C-gllhEE.js";import"./index-iMUnvLDN.js";import"./index-C_FuESZo.js";import"./index-C7cbvsoY.js";import"./index-B8-mDPTj.js";import"./index-DiRze4E6.js";import"./x-CO7q0cJa.js";import"./createLucideIcon-Dqhj70DO.js";import"./collapsible-B4xC7Uw3.js";import"./chevron-right-D0nXaMAF.js";import"./badge-BDYhkSD_.js";import"./card-DFDmFdd5.js";import"./input-pEpk-qOJ.js";import"./label-DhHrN2SM.js";import"./index-BYpK2aCF.js";import"./check-oqbnhOVh.js";import"./copy-B4DFOebc.js";import"./radio-group-DyT1oWRa.js";import"./index-Bxh-ijg9.js";import"./index-h1tf7OcD.js";import"./circle-Bdz7sStR.js";import"./sun-BLU8_Phw.js";import"./circle-user-BUHYt7oc.js";const{expect:t,screen:e,userEvent:m}=__STORYBOOK_MODULE_TEST__,te={title:"Components/desktop-setup/Settings",component:S,parameters:{layout:"fullscreen",docs:{description:{component:"デスクトップアプリの設定。サイドバーの下端の、ユーザー名のメニューの「設定」で、学習の画面に重ねて開きます。"}}},args:{page:"settings",bridge:l(y.chatgpt)}},u=g=>async()=>{await m.click(await e.findByRole("button",{name:g})),await t(await e.findByRole("heading",{name:g,level:2})).toBeVisible()},r={},a={args:{bridge:l(y.apiKey)}},o={args:{bridge:l(y.rejected)}},i={args:{bridge:l(y.rejected)},play:async()=>{await m.click(await e.findByRole("button",{name:"ブラウザでサインイン"})),await t(e.getByRole("button",{name:"URLをコピー"})).toBeVisible()}},n={play:async()=>{await m.type(await e.findByLabelText("APIキー"),B),await m.click(e.getByRole("button",{name:"このキーに切り替える"})),await t(await e.findByText(/^API キーが正しくないか/)).toBeVisible()}},s={play:u("手元のフォルダ")},c={play:u("表示")},p={play:u("アカウント")},d={globals:{viewport:{value:"iphoneSE"}},play:async()=>{const w=(await e.findByRole("heading",{name:"AIへの接続",level:2})).closest("section")?.parentElement;await t(window.innerWidth).toBe(375),await t(w?.scrollWidth).toBe(w?.clientWidth),await t(e.getByLabelText("APIキー").clientWidth).toBeGreaterThan(200)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source},description:{story:"ChatGPTのプランでつないでいるとき。つないだまま、APIキーに切り替えられます。",...r.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    bridge: createDesktopBridge(SETUP_STATUS.apiKey)
  }
}`,...a.parameters?.docs?.source},description:{story:"OpenAIのAPIキーでつないでいるとき。",...a.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    bridge: createDesktopBridge(SETUP_STATUS.rejected)
  }
}`,...o.parameters?.docs?.source},description:{story:"期限切れなどで接続が無効になったとき。質問すると設定がひとりでに開き、理由を見せます。",...o.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    bridge: createDesktopBridge(SETUP_STATUS.rejected)
  },
  play: async () => {
    await userEvent.click(await screen.findByRole('button', {
      name: 'ブラウザでサインイン'
    }));
    await expect(screen.getByRole('button', {
      name: 'URLをコピー'
    })).toBeVisible();
  }
}`,...i.parameters?.docs?.source},description:{story:"ブラウザでのサインインを待っているとき。違うブラウザで開いた場合のために、URLをコピーできます。",...i.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  play: async () => {
    await userEvent.type(await screen.findByLabelText('APIキー'), INVALID_API_KEY);
    await userEvent.click(screen.getByRole('button', {
      name: 'このキーに切り替える'
    }));
    await expect(await screen.findByText(/^API キーが正しくないか/)).toBeVisible();
  }
}`,...n.parameters?.docs?.source},description:{story:"使えないAPIキーを入れたとき。理由を入力欄のそばに出し、いまの接続は変えません。",...n.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: openSection('手元のフォルダ')
}`,...s.parameters?.docs?.source},description:{story:"AIが答えるときに読む、手元のフォルダを選びます。",...s.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: openSection('表示')
}`,...c.parameters?.docs?.source},description:{story:"学習の画面の言語と外観を変えます。",...c.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: openSection('アカウント')
}`,...p.parameters?.docs?.source},description:{story:"Quriからログアウトします。",...p.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'iphoneSE'
    }
  },
  play: async () => {
    const heading = await screen.findByRole('heading', {
      name: 'AIへの接続',
      level: 2
    });
    const pane = heading.closest('section')?.parentElement;
    await expect(window.innerWidth).toBe(375);
    await expect(pane?.scrollWidth).toBe(pane?.clientWidth);
    await expect(screen.getByLabelText('APIキー').clientWidth).toBeGreaterThan(200);
  }
}`,...d.parameters?.docs?.source},description:{story:"ウィンドウを狭くしたとき。設定の種類を上に並べ、中身の幅を保ちます。",...d.parameters?.docs?.description}}};const re=["ConnectedWithChatGpt","ConnectedWithApiKey","ConnectionRejected","WaitingForSignIn","ApiKeyRefused","Folders","Display","Account","NarrowWindow"];export{p as Account,n as ApiKeyRefused,a as ConnectedWithApiKey,r as ConnectedWithChatGpt,o as ConnectionRejected,c as Display,s as Folders,d as NarrowWindow,i as WaitingForSignIn,re as __namedExportsOrder,te as default};
