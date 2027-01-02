import { createContext } from 'react'
import type { QuriFigure } from '@quri/contracts/figure'

export type FigureEvents = {
  /** 図が画面に入ったとき。図を表示している間に 1 回だけ呼ぶ。 */
  onView: (kind: QuriFigure['kind']) => void
  /** 図を画像で保存し終えたとき。画像にできなかったときは呼ばない。 */
  onSaved: (kind: QuriFigure['kind']) => void
}

/** 図の表示と保存を知らせる先。図は回答の Markdown の奥で描かれ props を渡せないので、context で渡す。 */
export const FigureEventsContext = createContext<FigureEvents | null>(null)
