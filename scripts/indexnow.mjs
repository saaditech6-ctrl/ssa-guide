import { readFile } from "node:fs/promises"
import path from "node:path"

const root = process.cwd()
const args = process.argv.slice(2)
const dryRun = args.includes("--dry-run")
const changedOnly = args.includes("--changed")
const sitemapOnly = args.includes("--sitemap")

function optionValue(name) {
  const index = args.indexOf(name)
  return index >= 0 ? args[index + 1] : undefined
}

const days = Number(optionValue("--days") ?? "7")
const positionalUrls = args.filter((arg) =>
  arg.startsWith("http://") || arg.startsWith("https://"),
)

async function loadEnvFile(fileName) {
  try {
    const source = await readFile(path.join(root, fileName), "utf8")
    for (const line of source.split(/\r?\n/)) {
      const match = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)=(.*)$/)
      if (!match) continue
      const [, name, rawValue] = match
      if (!(name in process.env)) {
        let value = rawValue.trim()
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1)
        }
        process.env[name] = value
      }
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error
  }
}

await loadEnvFile(".env")
await loadEnvFile(".env.local")

const key = process.env.INDEXNOW_KEY?.trim()
if (!key) {
  console.error("INDEXNOW_KEY is missing. Set it in the environment or .env.local.")
  process.exit(1)
}

const host = "www.socialsecurityguidecalc.com"
const siteUrl = `https://${host}`

function dateInDays(value) {
  const date = new Date(value.includes("T") ? value : `${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? null : date
}

async function readSitemapUrls() {
  const [siteIndexSource, articlesSource] = await Promise.all([
    readFile(path.join(root, "src/lib/site-index.ts"), "utf8"),
    readFile(path.join(root, "src/lib/articles.ts"), "utf8"),
  ])

  const urls = []
  for (const match of siteIndexSource.matchAll(/\{\s*path:\s*"([^"]+)"/g)) {
    urls.push(`${siteUrl}${match[1] === "/" ? "" : match[1]}`)
  }

  for (const match of articlesSource.matchAll(/["']?slug["']?\s*:\s*"([^"]+)"/g)) {
    const start = match.index
    const next = articlesSource.indexOf("slug:", start + match[0].length)
    const end = next >= 0 ? next : articlesSource.length
    const block = articlesSource.slice(start, end)
    if (!/\bnoindex:\s*true\b/.test(block)) {
      urls.push(`${siteUrl}/blog/${match[1]}`)
    }
  }

  return [...new Set(urls)]
}

async function readChangedUrls() {
  const [siteIndexSource, articlesSource] = await Promise.all([
    readFile(path.join(root, "src/lib/site-index.ts"), "utf8"),
    readFile(path.join(root, "src/lib/articles.ts"), "utf8"),
  ])
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000
  const urls = []

  for (const match of siteIndexSource.matchAll(
    /\{\s*path:\s*"([^"]+)"\s*,\s*lastModified:\s*"([^"]+)"/g,
  )) {
    const [, route, lastModified] = match
    const date = dateInDays(lastModified)
    if (date && date.getTime() >= cutoff) {
      urls.push(`${siteUrl}${route === "/" ? "" : route}`)
    }
  }

  const slugs = [...articlesSource.matchAll(/["']?slug["']?\s*:\s*"([^"]+)"/g)]
  for (let index = 0; index < slugs.length; index += 1) {
    const match = slugs[index]
    const start = match.index
    const end = slugs[index + 1]?.index ?? articlesSource.length
    const block = articlesSource.slice(start, end)
    if (/\bnoindex:\s*true\b/.test(block)) continue

    const updated =
      block.match(/["']?updatedDate["']?\s*:\s*"([^"]+)"/)?.[1] ??
      block.match(/["']?lastUpdated["']?\s*:\s*"([^"]+)"/)?.[1]
    const date = updated ? dateInDays(updated) : null
    if (date && date.getTime() >= cutoff) {
      urls.push(`${siteUrl}/blog/${match[1]}`)
    }
  }

  return [...new Set(urls)]
}

let urls
if (changedOnly) {
  urls = await readChangedUrls()
} else if (positionalUrls.length > 0) {
  urls = [...new Set(positionalUrls)]
} else if (sitemapOnly || positionalUrls.length === 0) {
  urls = await readSitemapUrls()
}

urls = (urls ?? []).filter((url) => {
  try {
    const parsed = new URL(url)
    return parsed.protocol === "https:" && parsed.hostname === host
  } catch {
    return false
  }
})

if (urls.length === 0) {
  console.log("No URLs to submit.")
  process.exit(0)
}

if (dryRun) {
  console.log("Dry run - URLs that would be submitted:")
  for (const url of urls) console.log(url)
  process.exit(0)
}

const payload = {
  host,
  key,
  keyLocation: `${siteUrl}/${key}.txt`,
  urlList: urls,
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
})

if (!response.ok) {
  const body = await response.text()
  console.error(`IndexNow submission failed (${response.status}): ${body}`)
  process.exit(1)
}

console.log(`Submitted ${urls.length} URL(s) to IndexNow.`)
