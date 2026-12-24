import { useCallback, useEffect, useRef, type FocusEvent } from 'react'
import { isNoteBodyBlank } from '../lib/noteBody'

/** 欄の blur を、付箋を離れた操作に読み替える。空の付箋は離れると消えるので、消してよい時まで知らせるのを待つ */
export function useNoteBlur(onNoteBlur: (id: string) => void) {
  const mouseDownRef = useRef(false)
  const leavingIdRef = useRef<string | null>(null)

  useEffect(() => {
    const press = () => {
      mouseDownRef.current = true
    }
    const release = () => {
      mouseDownRef.current = false
    }
    window.addEventListener('mousedown', press, true)
    window.addEventListener('mouseup', release, true)
    return () => {
      window.removeEventListener('mousedown', press, true)
      window.removeEventListener('mouseup', release, true)
    }
  }, [])

  const handleBlur = useCallback(
    (id: string, event: FocusEvent<HTMLTextAreaElement>) => {
      const field = event.currentTarget
      if (!isNoteBodyBlank(field.value)) {
        onNoteBlur(id)
        return
      }
      // 別のタブやアプリへ切り替えたときの blur では、欄が activeElement のまま残る。戻れば続きを書ける
      if (document.activeElement === field) return
      if (!mouseDownRef.current) {
        onNoteBlur(id)
        return
      }
      // 押している間にカードを消すと、下の付箋がずれてクリックが外れる。click が届いた後に知らせる
      leavingIdRef.current = id
      window.addEventListener(
        'mouseup',
        () =>
          setTimeout(() => {
            leavingIdRef.current = null
            onNoteBlur(id)
          }),
        { once: true }
      )
    },
    [onNoteBlur]
  )

  /** 空のまま離れたので、このクリックの後に消える付箋か */
  const isLeaving = useCallback((id: string) => leavingIdRef.current === id, [])

  return { handleBlur, isLeaving }
}
