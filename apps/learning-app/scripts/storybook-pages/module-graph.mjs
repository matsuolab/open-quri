import path from 'node:path'
import ts from 'typescript'

const APP_DIR = 'apps/learning-app'
const CONFIG_DIR = `${APP_DIR}/.storybook/`
const PREVIEW = `${CONFIG_DIR}preview.tsx`
const STORY_FILE = /\.stories\.tsx?$/
const CSS_IMPORT = /@import\s+['"]([^'"]+)['"]/g
const CSS_COMMENT = /\/\*[\s\S]*?\*\//g
const PACKAGE_IMPORT = /^@quri\/([^/]+)\/(.+)$/
const BARREL = /\/index\.tsx?$/

/** Storybook の出力は learning-app からの相対パスなので、git と同じリポジトリからの相対パスにそろえる */
export const toRepoPath = (appPath) => path.posix.join(APP_DIR, appPath)

export const isStoryFile = (file) => STORY_FILE.test(file)

function resolveCssImport(specifier, cssPath, readAfter) {
  if (specifier.startsWith('.')) return path.posix.join(path.posix.dirname(cssPath), specifier)
  const [, name, entry] = PACKAGE_IMPORT.exec(specifier) ?? []
  if (!name) return null
  const packageDir = `packages/${name}`
  const target = JSON.parse(readAfter(`${packageDir}/package.json`) || '{}').exports?.[`./${entry}`]
  return target ? path.posix.join(packageDir, target) : null
}

export function collectImporters(stats, readAfter) {
  const importers = new Map()
  const add = (file, importer) => importers.set(file, [...(importers.get(file) ?? []), importer])

  for (const { id, reasons } of stats.modules) {
    for (const { moduleName } of reasons) add(toRepoPath(id), toRepoPath(moduleName))
  }
  // CSS の @import はビルド時に 1 つにまとめられて stats に残らないので、読み込み元から補う
  const visited = new Set()
  const addCssImports = (cssPath) => {
    if (visited.has(cssPath)) return
    visited.add(cssPath)
    for (const [, specifier] of readAfter(cssPath).replace(CSS_COMMENT, '').matchAll(CSS_IMPORT)) {
      const imported = resolveCssImport(specifier, cssPath, readAfter)
      if (imported === null) continue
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

const parse = (source) => ts.createSourceFile('module.tsx', source, ts.ScriptTarget.Latest)

/** barrel が file を export し直している名前。export し直していないか、名前が決まらない (export *) なら null */
function findReexportedNames(file, barrel, readAfter) {
  if (!BARREL.test(barrel)) return null
  const target = file.replace(/(\/index)?\.tsx?$/, '')
  const clauses = parse(readAfter(barrel))
    .statements.filter(
      (statement) =>
        ts.isExportDeclaration(statement) &&
        statement.moduleSpecifier?.text.startsWith('.') &&
        path.posix.join(path.posix.dirname(barrel), statement.moduleSpecifier.text) === target
    )
    .map(({ exportClause }) => exportClause)
  const areNamed = clauses.every((clause) => clause && ts.isNamedExports(clause))
  if (clauses.length === 0 || !areNamed) return null
  return new Set(clauses.flatMap(({ elements }) => elements.map(({ name }) => name.text)))
}

/** import 元は解決せず、名前だけで比べる。使う名前が分からない書き方なら、使うとみなす */
function mayUse(user, names, readAfter) {
  const source = readAfter(user)
  if (source.includes('import(')) return true
  return parse(source).statements.some((statement) => {
    if (ts.isExportDeclaration(statement) && !statement.exportClause) return true
    const bindings = ts.isImportDeclaration(statement)
      ? statement.importClause?.namedBindings
      : ts.isExportDeclaration(statement) && statement.exportClause
    if (!bindings) return false
    if (!bindings.elements) return true
    return bindings.elements.some(({ name, propertyName }) =>
      names.has((propertyName ?? name).text)
    )
  })
}

/** file を実際に使う読み込み元。index.ts は、export し直した名前を使うファイルまで見通す */
function findUsers(file, importers, readAfter) {
  return (importers.get(file) ?? []).flatMap((importer) => {
    const names = findReexportedNames(file, importer, readAfter)
    if (names === null) return [importer]
    return (importers.get(importer) ?? []).filter((user) => mayUse(user, names, readAfter))
  })
}

/** 変更したファイルから読み込み元をたどり、行き着いた Story のファイルとそこまでの距離、プレビュー全体に届くかを返す */
export function traceUsage(file, importers, readAfter) {
  const storyFiles = new Map()
  const visited = new Set([file])
  let isShared = file.startsWith(CONFIG_DIR)
  let frontier = [file]
  let distance = 0
  while (frontier.length > 0) {
    distance += 1
    const users = frontier.flatMap((current) => findUsers(current, importers, readAfter))
    frontier = []
    for (const user of users) {
      if (visited.has(user)) continue
      visited.add(user)
      if (user === PREVIEW) isShared = true
      if (isStoryFile(user)) storyFiles.set(user, distance)
      else frontier.push(user)
    }
  }
  return { file, isShared, storyFiles }
}
