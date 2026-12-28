import path from 'node:path'
import ts from 'typescript'

const APP_DIR = 'apps/learning-app'
const CONFIG_DIR = `${APP_DIR}/.storybook/`
const PREVIEW = `${CONFIG_DIR}preview.tsx`
const STORY_FILE = /\.stories\.tsx?$/
const COMPONENT_FILE = /\/components\/.*(?<!\.test|\.stories)\.tsx$/
const CSS_IMPORT = /@import\s+['"](\.[^'"]+)['"]/g

/** Storybook の出力は learning-app からの相対パスなので、git と同じリポジトリからの相対パスにそろえる */
const toRepoPath = (appPath) => path.posix.join(APP_DIR, appPath)

function collectIdentifiers(node, found = new Set()) {
  if (ts.isIdentifier(node)) found.add(node.text)
  ts.forEachChild(node, (child) => void collectIdentifiers(child, found))
  return found
}

function declaredNames(statement) {
  if (ts.isExportAssignment(statement)) return ['default']
  if (ts.isVariableStatement(statement)) {
    return statement.declarationList.declarations.flatMap(({ name }) => [
      ...collectIdentifiers(name),
    ])
  }
  if (ts.isImportDeclaration(statement)) {
    return statement.importClause ? [...collectIdentifiers(statement.importClause)] : []
  }
  return statement.name ? [statement.name.text] : []
}

/** トップレベルの宣言ごとに、整形の違いを除いた文面と、その中で使っている名前を集める */
function parseDeclarations(source) {
  const file = ts.createSourceFile(
    'story.tsx',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  return new Map(
    file.statements.flatMap((statement) => {
      const declaration = {
        text: statement.getFullText().replace(/\s+/g, ''),
        uses: collectIdentifiers(statement),
      }
      return declaredNames(statement).map((name) => [name, declaration])
    })
  )
}

function findChangedExports(before, after) {
  const previous = parseDeclarations(before)
  const current = parseDeclarations(after)

  const isChanged = (name, visited = new Set()) => {
    const declaration = current.get(name)
    if (!declaration || visited.has(name)) return false
    visited.add(name)
    if (declaration.text !== previous.get(name)?.text) return true
    return [...declaration.uses].some((used) => isChanged(used, visited))
  }
  return {
    isAdded: (name) => !previous.has(name),
    isUpdated: (name) => isChanged(name) || isChanged('default'),
  }
}

function groupStoriesByFile(index) {
  const stories = Object.values(index.entries).filter(({ type }) => type === 'story')
  return Map.groupBy(stories, ({ importPath }) => toRepoPath(importPath))
}

function collectImporters(stats, readAfter) {
  const importers = new Map()
  const add = (file, importer) => importers.set(file, [...(importers.get(file) ?? []), importer])

  for (const { id, reasons } of stats.modules) {
    for (const { moduleName } of reasons) add(toRepoPath(id), toRepoPath(moduleName))
  }
  // CSS の @import はビルド時に 1 つにまとめられて stats に残らないので、読み込み元から補う
  const addCssImports = (cssPath) => {
    for (const [, specifier] of readAfter(cssPath).matchAll(CSS_IMPORT)) {
      const imported = path.posix.join(path.posix.dirname(cssPath), specifier)
      add(imported, cssPath)
      addCssImports(imported)
    }
  }
  const appCss = [...importers.keys()].filter(
    (file) => file.startsWith(`${APP_DIR}/src/`) && file.endsWith('.css')
  )
  appCss.forEach(addCssImports)
  return importers
}

/** 変更したファイルから読み込み元をたどり、行き着いた Story のファイルとそこまでの距離、プレビュー全体に届くかを返す */
function traceUsage(file, importers) {
  const storyFiles = new Map()
  const visited = new Set([file])
  let isShared = file.startsWith(CONFIG_DIR)
  let frontier = [file]
  for (let distance = 1; frontier.length > 0; distance++) {
    const next = frontier.flatMap((current) => importers.get(current) ?? [])
    frontier = []
    for (const importer of next) {
      if (visited.has(importer)) continue
      visited.add(importer)
      if (importer === PREVIEW) isShared = true
      if (STORY_FILE.test(importer)) storyFiles.set(importer, distance)
      else frontier.push(importer)
    }
  }
  return { file, isShared, storyFiles }
}

function classifyEditedStories(changes, storiesByFile, readBefore, readAfter) {
  const added = []
  const updated = []
  for (const { path: file, previousPath } of changes) {
    const stories = storiesByFile.get(file)
    if (!stories) continue
    const before = previousPath === null ? '' : readBefore(previousPath)
    const { isAdded, isUpdated } = findChangedExports(before, readAfter(file))
    for (const { id, title, name, exportName } of stories) {
      if (isAdded(exportName)) added.push({ id, title, name })
      else if (isUpdated(exportName)) updated.push({ id, title, name })
    }
  }
  return { added, updated }
}

function rankAffected(usages, storiesByFile, listedIds) {
  const distances = new Map()
  for (const [file, distance] of usages.flatMap(({ storyFiles }) => [...storyFiles])) {
    distances.set(file, Math.min(distance, distances.get(file) ?? Infinity))
  }
  return [...distances]
    .sort(([fileA, a], [fileB, b]) => a - b || fileA.localeCompare(fileB))
    .flatMap(([file]) => {
      const stories = (storiesByFile.get(file) ?? []).filter(({ id }) => !listedIds.has(id))
      if (stories.length === 0) return []
      return [{ title: stories[0].title, id: stories[0].id, count: stories.length }]
    })
}

/** PR の差分から、追加・更新した Story と、使っている部品が変わって影響を受ける Story を割り出す */
export function findStoryChanges({ changes, index, stats, readBefore, readAfter }) {
  const storiesByFile = groupStoriesByFile(index)
  const present = changes.filter(({ status }) => status !== 'D')
  const { added, updated } = classifyEditedStories(present, storiesByFile, readBefore, readAfter)

  const importers = collectImporters(stats, readAfter)
  const usages = present
    .filter(({ path: file }) => !STORY_FILE.test(file))
    .map(({ path: file }) => traceUsage(file, importers))
  const local = usages.filter(({ isShared }) => !isShared)

  return {
    added,
    updated,
    affected: rankAffected(
      local,
      storiesByFile,
      new Set([...added, ...updated].map(({ id }) => id))
    ),
    shared: usages.filter(({ isShared }) => isShared).map(({ file }) => file),
    uncovered: local
      .filter(({ file, storyFiles }) => COMPONENT_FILE.test(file) && storyFiles.size === 0)
      .map(({ file }) => file),
  }
}
