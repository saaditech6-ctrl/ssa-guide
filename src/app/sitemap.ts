import type { MetadataRoute } from "next"
import { getIndexablePages, SITE_BASE_URL } from "@/lib/site-index"

const baseUrl = SITE_BASE_URL.replace(/\/+$/, "")

function parseStrictDate(value: string | undefined, path: string): Date {
  if (!value) {
    throw new Error(`Missing lastModified date for indexable route: ${path}`)
  }

  const trimmed = value.trim()
  const isIsoDate = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
  const isUsLongDate = /^[A-Za-z]+ \d{1,2}, \d{4}$/.test(trimmed)

  if (!isIsoDate && !isUsLongDate) {
    throw new Error(`Invalid date format ("${value}") for route: ${path}`)
  }

  const parsed = new Date(trimmed)
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Unparseable date ("${value}") for route: ${path}`)
  }

  return parsed
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getIndexablePages()

  return pages.map((page) => {
    const normalizedPath = page.path === "/" ? "" : page.path.startsWith("/") ? page.path : `/${page.path}`
    return {
      url: `${baseUrl}${normalizedPath}`,
      lastModified: parseStrictDate(page.lastModified, page.path),
    }
  })
}