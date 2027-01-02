/** 理解度チェックの 1 問。答えるまで、正解と解説は持たない */
export interface CheckQuestion {
  id: string
  text: string
  choices: string[]
  answer: CheckAnswer | null
}

interface CheckAnswer {
  /** 選んだ選択肢の位置。「分からない」なら null */
  selected: number | null
  /** 正しい選択肢の位置 */
  correct: number
  explanation: string
}

/** チェックで確かめた知識・スキルと、いまの状態 */
export interface CheckedSkill {
  id: string
  /** 「〜できる」の形の名前 */
  name: string
  status: 'can_do' | 'not_yet'
}
