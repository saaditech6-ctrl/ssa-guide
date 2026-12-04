import { readFile, readdir } from "node:fs/promises"
import path from "node:path"
import process from "node:process"
import ts from "typescript"

const root = process.cwd()
const appDir = path.join(root, "src", "app")
const articlesFile = path.join(root, "src", "lib", "articles.ts")
const siteIndexFile = path.join(root, "src", "lib", "site-index.ts")
const redirectsFile = path.join(root, "next.config.ts")
const [articlesSource, siteIndexSource, redirectsSource] = await Promise.all([
  readFile(articlesFile, "utf8"),
  readFile(siteIndexFile, "utf8"),
  readFile(redirectsFile, "utf8"),
])

const failures = []
const warnings = []

function relative(file) {
  return path.relative(root, file).split(path.sep).join("/")
}

function reportFailure(file, slug, message) {
  failures.push(`${relative(file)}${slug ? ` [${slug}]` : ""}: ${message}`)
}

function propertyName(property, sourceFile) {
  return ts.isPropertyAssignment(property)
    ? property.name.getText(sourceFile).replace(/^["']|["']$/g, "")
    : undefined
}

function getProperty(object, name, sourceFile) {
  if (!ts.isObjectLiteralExpression(object)) return undefined
  return object.properties.find((property) => propertyName(property, sourceFile) === name)
}

function getStaticString(node) {
  if (node && ts.isStringLiteralLike(node)) return node.text
  return undefined
}

function getStringValue(node, sourceFile) {
  if (!node) return undefined
  if (ts.isStringLiteralLike(node)) return node.text
  if (ts.isTemplateExpression(node)) return node.getText(sourceFile)
  return undefined
}

function parseTypeScript(source, file) {
  const parsed = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  for (const diagnostic of parsed.parseDiagnostics) {
    const position = diagnostic.start === undefined
      ? ""
      : `:${parsed.getLineAndCharacterOfPosition(diagnostic.start).line + 1}`
    reportFailure(file, "", `cannot parse TypeScript${position}`)
  }
  return parsed
}

const articlesFileSource = parseTypeScript(articlesSource, articlesFile)
const siteIndexAst = parseTypeScript(siteIndexSource, siteIndexFile)
const articlesArray = findArrayDeclaration(articlesFileSource, "articles")
const staticPagesArray = findArrayDeclaration(siteIndexAst, "staticPages")

function findArrayDeclaration(sourceFile, name) {
  let result
  function visit(node) {
    if (
      ts.isVariableDeclaration(node) &&
      node.name.getText(sourceFile) === name &&
      node.initializer &&
      ts.isArrayLiteralExpression(node.initializer)
    ) {
      result = node.initializer
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return result
}

if (!articlesArray) {
  reportFailure(articlesFile, "", "could not find the articles array")
}
if (!staticPagesArray) {
  reportFailure(siteIndexFile, "", "could not find the staticPages array")
}

function readArticle(object) {
  const value = (name) => {
    const property = getProperty(object, name, articlesFileSource)
    return property && ts.isPropertyAssignment(property)
      ? getStringValue(property.initializer, articlesFileSource)
      : undefined
  }
  return {
    object,
    slug: value("slug"),
    title: value("title"),
    metaTitle: value("metaTitle"),
    metaDescription: value("metaDescription"),
    excerpt: value("excerpt"),
    lastUpdated: value("lastUpdated"),
    content: value("content"),
    image: value("image"),
  }
}

function articleTextContent(object) {
  const parts = []
  function visit(node) {
    if (ts.isStringLiteralLike(node)) {
      parts.push(node.text)
    } else if (ts.isTemplateExpression(node)) {
      parts.push(node.head.text, ...node.templateSpans.map((span) => span.literal.text))
    }
    ts.forEachChild(node, visit)
  }
  visit(object)
  return parts.join("\n")
}

const articles = articlesArray
  ? articlesArray.elements
    .filter(ts.isObjectLiteralExpression)
    .map(readArticle)
  : []
const articleBySlug = new Map()
const articlePaths = new Set()
const titleOwners = new Map()
const metaTitleOwners = new Map()

function normalizedTitle(title) {
  return title.trim().replace(/\s+/g, " ").toLocaleLowerCase("en-US")
}

function checkUniqueTitle(owners, field, value, article) {
  if (!value) return
  const key = normalizedTitle(value)
  const previous = owners.get(key)
  if (previous && previous !== article.slug) {
    reportFailure(
      articlesFile,
      article.slug,
      `duplicate ${field} "${value}" also used by article "${previous}"`,
    )
  } else {
    owners.set(key, article.slug)
  }
}

function checkForbiddenText(text, file, slug) {
  const forbidden = [
    { pattern: /\[VERIFY/i, label: "[VERIFY" },
    { pattern: /\[ADD/i, label: "[ADD" },
    { pattern: /TODO\(/i, label: "TODO(" },
    { pattern: /Internal Link Opportunity/i, label: "Internal Link Opportunity" },
  ]
  for (const { pattern, label } of forbidden) {
    if (pattern.test(text)) reportFailure(file, slug, `contains forbidden text "${label}"`)
  }
}

const siteBaseUrl = siteIndexSource.match(/export const SITE_BASE_URL = "([^"]+)"/)?.[1]
if (!siteBaseUrl) {
  reportFailure(siteIndexFile, "", "could not read SITE_BASE_URL")
}
const siteUrl = new URL(siteBaseUrl ?? "https://invalid.local")
const siteHost = siteUrl.hostname.replace(/^www\./, "")

function externalImageHost(value) {
  if (!/^https?:\/\//i.test(value)) return false
  try {
    const hostname = new URL(value).hostname
    return hostname.replace(/^www\./, "") === siteHost ? undefined : hostname
  } catch {
    return "(invalid URL)"
  }
}

function checkImage(value, file, slug, label) {
  const hostname = value && externalImageHost(value)
  if (hostname) reportFailure(file, slug, `${label} uses external image host "${hostname}"`)
}

for (const article of articles) {
  if (!article.slug) {
    reportFailure(articlesFile, "", "article is missing a slug")
    continue
  }
  if (articleBySlug.has(article.slug)) {
    reportFailure(articlesFile, article.slug, "duplicate article slug")
  }
  articleBySlug.set(article.slug, article)
  articlePaths.add(`/blog/${article.slug}`)

  const titleTag = article.metaTitle || article.title || ""
  const description = article.metaDescription || article.excerpt || ""
  if (titleTag.length > 60) {
    reportFailure(articlesFile, article.slug, `title tag is ${titleTag.length} characters (maximum 60)`)
  }
  if (description.length > 160) {
    reportFailure(articlesFile, article.slug, `meta description is ${description.length} characters (maximum 160)`)
  }
  checkUniqueTitle(titleOwners, "title", article.title, article)
  checkUniqueTitle(metaTitleOwners, "metaTitle", article.metaTitle || article.title, article)
  checkForbiddenText(articleTextContent(article.object), articlesFile, article.slug)

  if (/<h1\b/i.test(article.content ?? "")) {
    reportFailure(articlesFile, article.slug, "article content contains an <h1> tag")
  }
  checkImage(article.image, articlesFile, article.slug, "article image")

  const contentImages = /<(?:img|Image)\b[^>]*\bsrc\s*=\s*(["'])(.*?)\1/gi
  for (const match of article.content?.matchAll(contentImages) ?? []) {
    checkImage(match[2], articlesFile, article.slug, "article content image")
  }

  if (/\b(?:2026|2027)\b/.test([
    article.title,
    article.metaTitle,
    article.metaDescription,
    article.excerpt,
    article.content,
  ].filter(Boolean).join("\n"))) {
    const lastUpdated = article.lastUpdated
    const date = lastUpdated ? Date.parse(`${lastUpdated.slice(0, 10)}T00:00:00Z`) : Number.NaN
    const today = new Date()
    const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
    const ageDays = Number.isNaN(date) ? undefined : Math.floor((todayUtc - date) / 86_400_000)
    if (ageDays !== undefined && ageDays > 120) {
      warnings.push(`${relative(articlesFile)} [${article.slug}]: lastUpdated is ${ageDays} days old and the page mentions 2026 or 2027`)
    }
  }
}

const redirectSources = new Set(
  [...redirectsSource.matchAll(/\{\s*source:\s*["']([^"']+)["']/g)]
    .map(([, source]) => source)
    .filter((source) => !/[:*()]/.test(source))
    .map(normalizePath),
)

function normalizePath(pathname) {
  let decoded = pathname
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    return pathname
  }
  const normalized = decoded.replace(/\/+$/, "")
  return normalized || "/"
}

const pageFiles = []
async function findPages(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      await findPages(fullPath)
    } else if (/\.(?:tsx?|jsx?)$/.test(entry.name)) {
      pageFiles.push(fullPath)
    }
  }
}
await findPages(appDir)

function routeForPageFile(file) {
  const relativePath = path.relative(appDir, file).split(path.sep).join("/")
  if (/\/page\.[^.]+$/.test(relativePath) || /^page\.[^.]+$/.test(relativePath)) {
    return `/${relativePath.replace(/\/page\.[^.]+$/, "").replace(/^page\.[^.]+$/, "")}`
      .replace(/\/+/g, "/")
      .replace(/\/$/, "") || "/"
  }
  return relativePath
}

const pageRoutes = pageFiles
  .filter((file) => /(?:^|[\\/])page\.[^.]+$/.test(file))
  .map(routeForPageFile)
  .filter((route) => route !== "/blog/[slug]")

function routeMatches(pattern, pathname) {
  const routeParts = pattern.split("/").filter(Boolean)
  const pathParts = pathname.split("/").filter(Boolean)
  let pathIndex = 0

  for (let routeIndex = 0; routeIndex < routeParts.length; routeIndex += 1) {
    const part = routeParts[routeIndex]
    if (/^\[\[\.\.\.[^\]]+\]\]$/.test(part)) return true
    if (/^\[\.\.\.[^\]]+\]$/.test(part)) return pathIndex < pathParts.length
    if (pathIndex >= pathParts.length) return false
    if (!/^\[[^\]]+\]$/.test(part) && part !== pathParts[pathIndex]) return false
    pathIndex += 1
  }
  return pathIndex === pathParts.length
}

function internalPath(value) {
  const href = value.trim()
  if (!href || href.startsWith("#") || href.includes("${") || href.includes("[")) return undefined
  if (!href.startsWith("/") && !/^https?:\/\//i.test(href)) return undefined

  let url
  try {
    url = new URL(href, siteUrl)
  } catch {
    return undefined
  }
  if (url.hostname.replace(/^www\./, "") !== siteHost) return undefined
  return normalizePath(url.pathname)
}

const guidePaths = new Set(["/guides"])
if (staticPagesArray) {
  for (const page of staticPagesArray.elements.filter(ts.isObjectLiteralExpression)) {
    const pagePath = getProperty(page, "path", siteIndexAst)
    const section = getProperty(page, "section", siteIndexAst)
    if (
      pagePath &&
      section &&
      ts.isPropertyAssignment(pagePath) &&
      ts.isPropertyAssignment(section) &&
      getStaticString(section.initializer) === "Guides"
    ) {
      const value = getStaticString(pagePath.initializer)
      if (value) guidePaths.add(normalizePath(value))
    }
  }
}

function labelIsToolLike(label) {
  return /\b(?:calculators?|estimators?|optimizers?|plan\s+finder)\b/i.test(label)
}

function checkLink(rawHref, label, file, slug) {
  const pathname = internalPath(rawHref)
  if (!pathname) return

  if (redirectSources.has(pathname)) {
    reportFailure(file, slug, `internal link targets redirect source "${pathname}"`)
    return
  }

  const exists = articlePaths.has(pathname) || pageRoutes.some((route) => routeMatches(route, pathname))
  if (!exists) {
    reportFailure(file, slug, `internal link target does not exist: "${pathname}"`)
  }

  const isArticleOrGuide =
    articlePaths.has(pathname) ||
    guidePaths.has(pathname) ||
    pathname.startsWith("/blog/") ||
    pathname.startsWith("/guides/")
  const isTool = pathname === "/calculators" || pathname.startsWith("/calculators/")
  if (labelIsToolLike(label) && isArticleOrGuide && !isTool) {
    reportFailure(file, slug, `tool-like link label "${label}" points to a guide or article "${pathname}"`)
  }
}

function stripMarkup(value) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, "\"")
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim()
}

function collectArticleLinks(article) {
  const anchors = /<a\b([^>]*)>([\s\S]*?)<\/a\s*>/gi
  for (const match of article.content?.matchAll(anchors) ?? []) {
    const href = match[1].match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2]
    if (href) checkLink(href, stripMarkup(match[2]), articlesFile, article.slug)
  }

  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const href = getProperty(node, "href", articlesFileSource)
      const label = getProperty(node, "label", articlesFileSource)
      if (href && label && ts.isPropertyAssignment(href) && ts.isPropertyAssignment(label)) {
        const hrefValue = getStaticString(href.initializer)
        const labelValue = getStaticString(label.initializer)
        if (hrefValue && labelValue) checkLink(hrefValue, labelValue, articlesFile, article.slug)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(article.object)
}

for (const article of articles) collectArticleLinks(article)

function jsxText(node, sourceFile) {
  if (ts.isJsxText(node)) return node.text
  if (ts.isJsxExpression(node) && node.expression) return getStaticString(node.expression) ?? ""
  if (ts.isJsxElement(node)) return node.children.map((child) => jsxText(child, sourceFile)).join("")
  if (ts.isJsxSelfClosingElement(node)) return ""
  return ""
}

function visitPageSource(source, file) {
  const sourceFile = parseTypeScript(source, file)
  checkForbiddenText(visiblePageText(sourceFile), file, routeForPageFile(file))
  const context = routeForPageFile(file)
  const staticStrings = new Map()

  function collectStaticStrings(node) {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.initializer
    ) {
      const value = getStaticString(node.initializer)
      if (value !== undefined) staticStrings.set(node.name.text, value)
    }
    ts.forEachChild(node, collectStaticStrings)
  }
  collectStaticStrings(sourceFile)

  function resolveString(node) {
    const value = getStaticString(node)
    if (value !== undefined) return value
    return node && ts.isIdentifier(node) ? staticStrings.get(node.text) : undefined
  }

  function visit(node) {
    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(sourceFile)
      const value = node.initializer && ts.isJsxExpression(node.initializer)
        ? resolveString(node.initializer.expression)
        : resolveString(node.initializer)
      if (name === "href" && value) {
        const opening = node.parent
        const element = opening.parent
        const label = ts.isJsxElement(element)
          ? stripMarkup(jsxText(element, sourceFile))
          : ""
        checkLink(value, label, file, context)
      }
      if (name === "src" && value) checkImage(value, file, context, "page image")
    }

    if (ts.isObjectLiteralExpression(node)) {
      const href = getProperty(node, "href", sourceFile)
      const label = getProperty(node, "label", sourceFile)
      if (href && label && ts.isPropertyAssignment(href) && ts.isPropertyAssignment(label)) {
        const hrefValue = resolveString(href.initializer)
        const labelValue = getStaticString(label.initializer)
        if (hrefValue && labelValue) checkLink(hrefValue, labelValue, file, context)
      }

      for (const property of node.properties) {
        const name = propertyName(property, sourceFile)
        if (
          (name === "src" || name === "image" || name === "imageUrl") &&
          ts.isPropertyAssignment(property)
        ) {
          const value = resolveString(property.initializer)
          if (value) checkImage(value, file, context, "page image")
        }
      }
    }

    if (ts.isArrayLiteralExpression(node)) {
      for (const element of node.elements) {
        if (!ts.isArrayLiteralExpression(element) || element.elements.length < 2) continue
        const label = getStaticString(element.elements[0])
        const href = getStaticString(element.elements[1])
        if (label && href?.startsWith("/")) checkLink(href, label, file, context)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)

  const htmlImages = /<(?:img|Image)\b[^>]*\bsrc\s*=\s*(["'])(.*?)\1/gi
  for (const match of source.matchAll(htmlImages)) {
    checkImage(match[2], file, context, "page image")
  }
}

function visiblePageText(sourceFile) {
  const text = []
  function visit(node) {
    if (ts.isJsxText(node) || ts.isStringLiteralLike(node)) {
      text.push(node.text)
    } else if (ts.isTemplateExpression(node)) {
      text.push(node.head.text, ...node.templateSpans.map((span) => span.literal.text))
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return text.join("\n")
}

for (const pageFile of pageFiles) {
  const source = await readFile(pageFile, "utf8")
  visitPageSource(source, pageFile)
}

if (warnings.length) {
  console.warn(`Content check warnings (${warnings.length}):\n${warnings.map((warning) => `WARN ${warning}`).join("\n")}`)
}

if (failures.length) {
  console.error(`Content check failed (${failures.length} issue${failures.length === 1 ? "" : "s"}):\n${failures.map((failure) => `FAIL ${failure}`).join("\n")}`)
  process.exitCode = 1
} else {
  console.log(`Content check passed (${articles.length} articles, ${pageFiles.length} app source files checked).`)
}
