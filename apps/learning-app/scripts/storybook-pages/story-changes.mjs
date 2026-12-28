import path from 'node:path'
import { compareStoryExports } from './story-exports.mjs'

const APP_DIR = 'apps/learning-app'
const CONFIG_DIR = `${APP_DIR}/.storybook/`
const PREVIEW = `${CONFIG_DIR}preview.tsx`
const STORY_FILE = /\.stories\.tsx?$/
const TEST_FILE = /\.test\.tsx?$/
// pages・app・エントリポイントはデータの取得や部品の組み立てを担い、Story を書く対象ではない
const COMPONENT_FILE =
  /^(apps\/learning-app\/src\/(?!pages\/|app\/|test\/|mocks\/|main\.)|packages\/(ui|material-viewer)\/src\/).*\.tsx$/
const CSS_IMPORT = /@import\s+['"]([^'"]+)['"]/g
const CSS_COMMENT = /\/\*[\s\S]*?\*\//g
const PACKAGE_IMPORT = /^@quri\/([^/]+)\/(.+)$/

/** Storybook の出力は learning-app からの相対パスなので、git と同じリポジトリからの相対パスにそろえる */
const toRepoPath = (appPath) => path.posix.join(APP_DIR, appPath)

function groupStoriesByFile(index) {
  const stories = Object.values(index.entries).filter(({ type }) => type === 'story')
  return Map.groupBy(stories, ({ importPath }) => toRepoPath(importPath))
}

function resolveCssImport(specifier, cssPath, readAfter) {
  if (specifier.startsWith('.')) return path.posix.join(path.posix.dirname(cssPath), specifier)
  const [, name, entry] = PACKAGE_IMPORT.exec(specifier) ?? []
  if (!name) return null
  const packageDir = `packages/${name}`
  const target = JSON.parse(readAfter(`${packageDir}/package.json`) || '{}').exports?.[`./${entry}`]
  return target ? path.posix.join(packageDir, target) : null
}

function collectImporters(stats, readAfter) {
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

/** 変更したファイルから読み込み元をたどり、行き着いた Story のファイルとそこまでの距離、プレビュー全体に届くかを返す */
function traceUsage(file, importers) {
  const storyFiles = new Map()
  const visited = new Set([file])
  let isShared = file.startsWith(CONFIG_DIR)
  let frontier = [file]
  let distance = 0
  while (frontier.length > 0) {
    distance += 1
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
  const relinkedFiles = []
  for (const { path: file, previousPath } of changes) {
    const stories = storiesByFile.get(file)
    if (!stories) continue
    const before = previousPath === null ? '' : readBefore(previousPath)
    const { isAdded, isUpdated, isRelinked } = compareStoryExports(before, readAfter(file))
    if (isRelinked) relinkedFiles.push(file)
    for (const { id, title, name, exportName } of stories) {
      if (isAdded(exportName)) added.push({ id, title, name })
      else if (isUpdated(exportName)) updated.push({ id, title, name })
    }
  }
  return { added, updated, relinkedFiles }
}

function rankAffected(reached, storiesByFile, listedIds) {
  const distances = new Map()
  for (const [file, distance] of reached) {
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
  const { added, updated, relinkedFiles } = classifyEditedStories(
    present,
    storiesByFile,
    readBefore,
    readAfter
  )

  const importers = collectImporters(stats, readAfter)
  const usages = present
    .filter(({ path: file }) => !STORY_FILE.test(file))
    .map(({ path: file }) => traceUsage(file, importers))
  const local = usages.filter(({ isShared }) => !isShared)

  return {
    added,
    updated,
    affected: rankAffected(
      [
        ...relinkedFiles.map((file) => [file, 1]),
        ...local.flatMap(({ storyFiles }) => [...storyFiles]),
      ],
      storiesByFile,
      new Set([...added, ...updated].map(({ id }) => id))
    ),
    shared: usages.filter(({ isShared }) => isShared).map(({ file }) => file),
    uncovered: local
      .filter(
        ({ file, storyFiles }) =>
          COMPONENT_FILE.test(file) && !TEST_FILE.test(file) && storyFiles.size === 0
      )
      .map(({ file }) => file),
  }
}
