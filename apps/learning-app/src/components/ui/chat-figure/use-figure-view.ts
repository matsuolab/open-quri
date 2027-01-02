import { useEffect, useState, type RefObject } from 'react'
import { useFireOnce } from '@/lib/useFireOnce'

/** 図のこの割合が見えるか、図が画面のこの割合を占めたら、画面に入ったとみなす。 */
const VISIBLE_RATIO = 0.5

/** 画面より長い図は半分が一度に入らないので、見える量が少し変わるたびに確かめる。 */
const THRESHOLDS = Array.from({ length: 101 }, (_, i) => i / 100)

function isInView(entry: IntersectionObserverEntry) {
  const screenHeight = entry.rootBounds?.height ?? window.innerHeight
  return (
    entry.intersectionRatio >= VISIBLE_RATIO ||
    entry.intersectionRect.height >= screenHeight * VISIBLE_RATIO
  )
}

/** 図が初めて画面に入ったときに onView を呼ぶ。onView がなければ見張らない。 */
export function useFigureView(ref: RefObject<HTMLElement | null>, onView?: () => void) {
  const [inView, setInView] = useState(false)
  const enabled = onView !== undefined
  useEffect(() => {
    const element = ref.current
    if (!enabled || !element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some(isInView)) return
        setInView(true)
        observer.disconnect()
      },
      { threshold: THRESHOLDS }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, enabled])
  useFireOnce(inView, () => onView?.())
}
