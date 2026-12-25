import '@testing-library/jest-dom/vitest'

// react-resizable-panels v4 が Group のマウントで生成する ResizeObserver が jsdom に無いため、スタブを置く
class ResizeObserverStub {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

// jsdom には scrollIntoView が無い。DOM のない node 環境のテストもこのファイルを読む
if (typeof Element !== 'undefined' && !('scrollIntoView' in Element.prototype)) {
  Object.assign(Element.prototype, { scrollIntoView() {} })
}

if (!('ResizeObserver' in globalThis)) {
  globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver
}
