import{j as e}from"./iframe-CuJFKdF_.js";import{D as i,e as l,a as s,b as d,c,f as g,d as u,g as D}from"./dialog-M57Ad3y3.js";import{B as n}from"./button-DiedEUXl.js";import{I as h}from"./input-Clx_We0y.js";import{L as p}from"./label-hqPfGvDJ.js";import{c as x}from"./createLucideIcon-DMjqRzBL.js";import{T as j}from"./triangle-alert-wk9bd5RH.js";import"./preload-helper-PPVm8Dsz.js";import"./index-lB02Cpy8.js";import"./index-Rnhwzfu1.js";import"./index-B1Y2486l.js";import"./index-ChlTykh0.js";import"./index-BUIuzE2N.js";import"./index-Dy_4gmjC.js";import"./index-BaJaMlkh.js";import"./index-CLAEIIhT.js";import"./utils-DFkqoX9a.js";import"./bundle-mjs-Bbg69IUi.js";import"./x-j5zohSvO.js";import"./index-BP1BFjtu.js";import"./index-H8P5FdY8.js";const v=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],C=x("trash-2",v),R={title:"UI/Dialog",component:i,tags:["autodocs"],parameters:{layout:"centered"}},a={render:()=>e.jsxs(i,{children:[e.jsx(l,{asChild:!0,children:e.jsx(n,{variant:"outline",children:"ダイアログを開く"})}),e.jsxs(s,{children:[e.jsxs(d,{children:[e.jsx(c,{children:"ダイアログタイトル"}),e.jsx(g,{children:"ダイアログの説明文です。操作に必要な情報を伝えます。"})]}),e.jsx("p",{className:"text-sm text-secondary-foreground",children:"ここにコンテンツが入ります。"}),e.jsxs(u,{children:[e.jsx(D,{asChild:!0,children:e.jsx(n,{variant:"outline",children:"閉じる"})}),e.jsx(n,{children:"確認"})]})]})]})},t={render:()=>e.jsxs(i,{children:[e.jsx(l,{asChild:!0,children:e.jsxs(n,{variant:"destructive",children:[e.jsx(C,{})," 削除"]})}),e.jsxs(s,{children:[e.jsxs(d,{children:[e.jsxs(c,{className:"flex items-center gap-2",children:[e.jsx(j,{className:"size-5 text-destructive"}),"教材を削除しますか？"]}),e.jsx(g,{children:"この操作は取り消せません。「ニューラルネットワーク入門」と関連するすべてのデータが完全に削除されます。"})]}),e.jsxs(u,{children:[e.jsx(D,{asChild:!0,children:e.jsx(n,{variant:"outline",children:"キャンセル"})}),e.jsx(n,{variant:"destructive",children:"削除する"})]})]})]})},o={render:()=>e.jsxs(i,{children:[e.jsx(l,{asChild:!0,children:e.jsx(n,{variant:"outline",children:"プロフィールを編集"})}),e.jsxs(s,{children:[e.jsxs(d,{children:[e.jsx(c,{children:"プロフィール編集"}),e.jsx(g,{children:"表示名とメールアドレスを変更できます。"})]}),e.jsxs("div",{className:"grid gap-4 py-2",children:[e.jsxs("div",{className:"grid gap-2",children:[e.jsx(p,{htmlFor:"name",children:"表示名"}),e.jsx(h,{id:"name",defaultValue:"田中 太郎"})]}),e.jsxs("div",{className:"grid gap-2",children:[e.jsx(p,{htmlFor:"email",children:"メールアドレス"}),e.jsx(h,{id:"email",type:"email",defaultValue:"tanaka@example.com"})]})]}),e.jsxs(u,{children:[e.jsx(D,{asChild:!0,children:e.jsx(n,{variant:"outline",children:"キャンセル"})}),e.jsx(n,{children:"保存"})]})]})]})},r={render:()=>e.jsxs(i,{children:[e.jsx(l,{asChild:!0,children:e.jsx(n,{variant:"outline",children:"操作必須ダイアログ"})}),e.jsxs(s,{showCloseButton:!1,onInteractOutside:m=>m.preventDefault(),onEscapeKeyDown:m=>m.preventDefault(),children:[e.jsxs(d,{children:[e.jsx(c,{children:"重要な確認"}),e.jsx(g,{children:"この操作を続行する前に、以下の内容を確認してください。"})]}),e.jsxs(u,{children:[e.jsx(D,{asChild:!0,children:e.jsx(n,{variant:"outline",children:"キャンセル"})}),e.jsx(n,{children:"続行する"})]})]})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">ダイアログを開く</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>ダイアログタイトル</DialogTitle>
          <DialogDescription>
            ダイアログの説明文です。操作に必要な情報を伝えます。
          </DialogDescription>
        </DialogHeader>
        <p className="text-sm text-secondary-foreground">ここにコンテンツが入ります。</p>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">閉じる</Button>
          </DialogClose>
          <Button>確認</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">
          <Trash2 /> 削除
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="size-5 text-destructive" />
            教材を削除しますか？
          </DialogTitle>
          <DialogDescription>
            この操作は取り消せません。「ニューラルネットワーク入門」と関連するすべてのデータが完全に削除されます。
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">キャンセル</Button>
          </DialogClose>
          <Button variant="destructive">削除する</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">プロフィールを編集</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>プロフィール編集</DialogTitle>
          <DialogDescription>表示名とメールアドレスを変更できます。</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="name">表示名</Label>
            <Input id="name" defaultValue="田中 太郎" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">メールアドレス</Label>
            <Input id="email" type="email" defaultValue="tanaka@example.com" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">キャンセル</Button>
          </DialogClose>
          <Button>保存</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">操作必須ダイアログ</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} onInteractOutside={e => e.preventDefault()} onEscapeKeyDown={e => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>重要な確認</DialogTitle>
          <DialogDescription>
            この操作を続行する前に、以下の内容を確認してください。
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">キャンセル</Button>
          </DialogClose>
          <Button>続行する</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...r.parameters?.docs?.source}}};const U=["Default","DeleteConfirmation","EditForm","ForceAction"];export{a as Default,t as DeleteConfirmation,o as EditForm,r as ForceAction,U as __namedExportsOrder,R as default};
