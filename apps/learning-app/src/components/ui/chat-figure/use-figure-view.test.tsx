import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ChatFigure } from './chat-figure'
import { quriFigureExamples } from './chat-figure.fixtures'
import { FigureEventsContext } from './figure-events-context'

const VIEWPORT_HEIGHT = 800

describe('図が画面に入ったことの知らせ', () => {
  const onView = vi.fn()
  /** jsdom は位置を測らないので、図の高さと見えている高さをブラウザの代わりに伝える。 */
  let scrollTo: ((figureHeight: number, visibleHeight: number) => void) | null
  let thresholds: number[]

  beforeEach(() => {
    onView.mockClear()
    scrollTo = null
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback, options: { threshold: number[] }) {
          thresholds = options.threshold
          scrollTo = (figureHeight, visibleHeight) =>
            act(() =>
              callback(
                [
                  {
                    intersectionRatio: visibleHeight / figureHeight,
                    intersectionRect: { height: visibleHeight },
                    rootBounds: { height: VIEWPORT_HEIGHT },
                  } as IntersectionObserverEntry,
                ],
                this as unknown as IntersectionObserver
              )
            )
        }
        observe() {}
        disconnect() {}
      }
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  function renderFigure() {
    render(
      <FigureEventsContext.Provider value={{ onView, onSaved: () => {} }}>
        <ChatFigure figure={quriFigureExamples.steps} />
      </FigureEventsContext.Provider>
    )
  }

  it('図の半分が画面に入ったときに、図の種類を 1 回だけ知らせる', () => {
    renderFigure()

    scrollTo?.(400, 100)
    expect(onView).not.toHaveBeenCalled()

    scrollTo?.(400, 200)
    scrollTo?.(400, 0)
    scrollTo?.(400, 400)
    expect(onView.mock.calls).toEqual([['steps']])
  })

  it('画面より長い図は、画面の半分を占めたときに知らせる', () => {
    renderFigure()

    scrollTo?.(4000, 300)
    expect(onView).not.toHaveBeenCalled()

    scrollTo?.(4000, 400)
    expect(onView.mock.calls).toEqual([['steps']])
    // ブラウザは見える割合が threshold をまたいだときだけ伝えるので、この割合も見張っておく
    expect(thresholds).toContain(400 / 4000)
  })

  it('横向きのスマホの低いチャット欄でも、画面より長い図を知らせる', () => {
    const screenHeight = 375
    const chatHeight = 231
    const figureHeight = 1212
    renderFigure()

    // 見える高さはチャット欄で頭打ちになるので、画面の半分との間に threshold がないと伝わらない
    const reported = thresholds.map((threshold) => threshold * figureHeight)
    expect(reported.some((height) => height >= screenHeight / 2 && height <= chatHeight)).toBe(true)
  })

  it('知らせる先がない所（スライドなど）では、画面に入ったかを見張らない', () => {
    render(<ChatFigure figure={quriFigureExamples.steps} />)

    expect(scrollTo).toBeNull()
  })
})
