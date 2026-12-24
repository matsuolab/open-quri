import type { AnnotationViewer, NotePageRef, NoteSortOrder, NoteView } from '../types'

type PagedNote = NoteView & { page: NotePageRef }

// 契約は date-time なので、時差や小数秒の表記の違いで並びが崩れないよう時刻として比べる
const byCreatedAtAsc = (a: NoteView, b: NoteView) =>
  Date.parse(a.createdAt) - Date.parse(b.createdAt)

const byIdAsc = (a: NoteView, b: NoteView) => {
  if (a.id === b.id) return 0
  return a.id < b.id ? -1 : 1
}

const byCreatedAtThenIdAsc = (a: NoteView, b: NoteView) => byCreatedAtAsc(a, b) || byIdAsc(a, b)

/** 並び順の切り替えは PDF だけなので、Notebook ではページ順を選んでいても新着順にする */
export function sortNotes(
  notes: NoteView[],
  order: NoteSortOrder,
  viewer: AnnotationViewer
): NoteView[] {
  if (order === 'newest' || viewer.kind !== 'pdf') {
    return [...notes].sort((a, b) => -byCreatedAtAsc(a, b) || byIdAsc(a, b))
  }
  const onCurrentDocument = (note: NoteView): note is PagedNote =>
    note.page?.documentId === viewer.documentId
  const paged = notes
    .filter(onCurrentDocument)
    .sort((a, b) => a.page.pageNumber - b.page.pageNumber || byCreatedAtThenIdAsc(a, b))
  const rest = notes.filter((note) => !onCurrentDocument(note)).sort(byCreatedAtThenIdAsc)
  return [...paged, ...rest]
}
