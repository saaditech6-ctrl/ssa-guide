import type { MetadataRoute } from "next"
import { SITE_BASE_URL } from "@/lib/site-index"

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_BASE_URL.replace(/\/+$/, "")

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: [
          "/api/",
          "/admin/",
          "/private/",
          "/search",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}