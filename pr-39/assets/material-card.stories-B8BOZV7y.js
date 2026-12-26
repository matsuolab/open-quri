import{j as r}from"./iframe-D5nGy6SP.js";import{m as p,M as S}from"./material-card-story-data-kuzSSWr2.js";import"./preload-helper-PPVm8Dsz.js";import"./tooltip-WSuVuyR6.js";import"./index-Cg0skl4P.js";import"./index-Co9vIUPB.js";import"./index-CywB35Eb.js";import"./index-BNlK7EVf.js";import"./index-mIOgqkJU.js";import"./index-CVSnpAEj.js";import"./index-Bzy07iQl.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./messages-nR3t_8K7.js";import"./circle-alert-D930rX0I.js";import"./createLucideIcon-Ccs7bJ-N.js";import"./external-link-B5mm_riv.js";import"./file-text-DnN1roeD.js";const{expect:t,fn:E,userEvent:o,waitFor:k,within:R}=__STORYBOOK_MODULE_TEST__,Y={title:"Components/material/MaterialCard",component:S,tags:["autodocs"],decorators:[a=>r.jsx("div",{className:"w-[320px] p-4",children:r.jsx(a,{})})],args:{title:"第1回 講義スライド",documentType:"file",fileType:"pdf",thumbnailUrl:null}},u={args:{thumbnailUrl:p}},g={},y={args:{title:"演習ノートブック",fileType:"ipynb",thumbnailUrl:p}},h={args:{title:"授業の補足資料",fileType:"txt"}},n={args:{thumbnailUrl:p,description:"PDF",detail:r.jsx("time",{dateTime:"2026-12-06T14:30:00+09:00",children:"最終更新: 2026/12/06 14:30"})}},w={args:{title:"参考文献一覧",documentType:"link",fileType:null,thumbnailUrl:p}},B=E(),C=E(),e={args:{thumbnailUrl:p,onClick:B,actions:r.jsx("button",{type:"button","aria-label":"ダウンロード",onClick:C,children:"保存"})},play:async({canvas:a})=>{await o.click(a.getByRole("button",{name:"ダウンロード"})),await t(C).toHaveBeenCalledTimes(1),await t(B).not.toHaveBeenCalled()}},i={args:{...e.args,title:"第1回 機械学習の基礎から応用までの講義スライドと演習の補足資料"},decorators:[a=>r.jsx("div",{className:"pt-24",children:r.jsx(a,{})})],play:async({canvas:a,canvasElement:v,args:T})=>{const d=a.getByText(T.title),m=R(v.ownerDocument.body);await o.hover(d),await t(await m.findByRole("tooltip")).toHaveTextContent(T.title);const b=v.ownerDocument.querySelector('[data-slot="tooltip-content"]'),x=d.closest("[data-card-body]").getBoundingClientRect(),f=b.getBoundingClientRect();await t(Math.abs((f.left+f.right-x.left-x.right)/2)).toBeLessThan(1),await t(b.getBoundingClientRect().bottom).toBeLessThan(d.getBoundingClientRect().top),await o.unhover(d),await k(()=>t(m.queryByRole("tooltip")).not.toBeInTheDocument()),await o.click(a.getByRole("button",{name:"ダウンロード"})),await t(C).toHaveBeenCalledTimes(1),await t(B).not.toHaveBeenCalled(),await o.tab({shift:!0}),await t(await m.findByRole("tooltip")).toHaveTextContent(T.title),await o.keyboard("{Escape}"),await k(()=>t(m.queryByRole("tooltip")).not.toBeInTheDocument()),await o.keyboard("{Enter}"),await t(B).toHaveBeenCalledTimes(1),await t(C).toHaveBeenCalledTimes(1)}},s={args:{...e.args,title:"Introduction to Machine Learning: Foundations, Practical Applications and Supplementary Exercises"}},c={args:{...e.args,title:"MachineLearningFoundationsAndPracticalApplicationsSupplementaryExercises2026.pdf"}},l={args:{...e.args,title:"教材"}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    thumbnailUrl: mockPdfCoverUrl
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: '演習ノートブック',
    fileType: 'ipynb',
    thumbnailUrl: mockPdfCoverUrl
  }
}`,...y.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: '授業の補足資料',
    fileType: 'txt'
  }
}`,...h.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    thumbnailUrl: mockPdfCoverUrl,
    description: 'PDF',
    detail: <time dateTime="2026-12-06T14:30:00+09:00">最終更新: 2026/12/06 14:30</time>
  }
}`,...n.parameters?.docs?.source},description:{story:"説明の下に補足情報（最終更新日時など）を 2 行目として出す。",...n.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    title: '参考文献一覧',
    documentType: 'link',
    fileType: null,
    thumbnailUrl: mockPdfCoverUrl
  }
}`,...w.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    thumbnailUrl: mockPdfCoverUrl,
    onClick: onCardClick,
    actions: <button type="button" aria-label="ダウンロード" onClick={onDownload}>
        保存
      </button>
  },
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'ダウンロード'
    }));
    await expect(onDownload).toHaveBeenCalledTimes(1);
    await expect(onCardClick).not.toHaveBeenCalled();
  }
}`,...e.parameters?.docs?.source},description:{story:"操作ボタンのクリックをカード本体へ伝播すると、意図しない画面遷移が起きる。",...e.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithAction.args,
    title: '第1回 機械学習の基礎から応用までの講義スライドと演習の補足資料'
  },
  decorators: [
  // Vitest では layout: 'centered' が効かずカードが上端に寄り Tooltip が下に反転するため、上に余白を取る
  Story => <div className="pt-24">
        <Story />
      </div>],
  play: async ({
    canvas,
    canvasElement,
    args
  }) => {
    const title = canvas.getByText(args.title);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.hover(title);
    await expect(await page.findByRole('tooltip')).toHaveTextContent(args.title);
    const tooltip = canvasElement.ownerDocument.querySelector('[data-slot="tooltip-content"]')!;
    const cardBounds = title.closest('[data-card-body]')!.getBoundingClientRect();
    const tooltipBounds = tooltip.getBoundingClientRect();
    await expect(Math.abs((tooltipBounds.left + tooltipBounds.right - cardBounds.left - cardBounds.right) / 2)).toBeLessThan(1);
    await expect(tooltip.getBoundingClientRect().bottom).toBeLessThan(title.getBoundingClientRect().top);
    await userEvent.unhover(title);
    await waitFor(() => expect(page.queryByRole('tooltip')).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole('button', {
      name: 'ダウンロード'
    }));
    await expect(onDownload).toHaveBeenCalledTimes(1);
    await expect(onCardClick).not.toHaveBeenCalled();
    await userEvent.tab({
      shift: true
    });
    await expect(await page.findByRole('tooltip')).toHaveTextContent(args.title);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(page.queryByRole('tooltip')).not.toBeInTheDocument());
    await userEvent.keyboard('{Enter}');
    await expect(onCardClick).toHaveBeenCalledTimes(1);
    await expect(onDownload).toHaveBeenCalledTimes(1);
  }
}`,...i.parameters?.docs?.source},description:{story:"長い教材名を1行で表示し、ホバーやキーボードで全文を確認する。",...i.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithAction.args,
    title: 'Introduction to Machine Learning: Foundations, Practical Applications and Supplementary Exercises'
  }
}`,...s.parameters?.docs?.source},description:{story:"英語の長い題名も、単語の区切りを含めて全文を確認できる。",...s.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithAction.args,
    title: 'MachineLearningFoundationsAndPracticalApplicationsSupplementaryExercises2026.pdf'
  }
}`,...c.parameters?.docs?.source},description:{story:"空白のない長い教材名も、全文表示ではカード幅に縛られず読める。",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithAction.args,
    title: '教材'
  }
}`,...l.parameters?.docs?.source},description:{story:"幅に収まる短い題名は、そのまま表示する。",...l.parameters?.docs?.description}}};const z=["PdfWithCover","PdfWithoutCover","Notebook","TextFile","WithDetail","ExternalLinkMaterial","WithAction","LongJapaneseTitle","LongEnglishTitle","LongUnbrokenTitle","ShortTitle"];export{w as ExternalLinkMaterial,s as LongEnglishTitle,i as LongJapaneseTitle,c as LongUnbrokenTitle,y as Notebook,u as PdfWithCover,g as PdfWithoutCover,l as ShortTitle,h as TextFile,e as WithAction,n as WithDetail,z as __namedExportsOrder,Y as default};
