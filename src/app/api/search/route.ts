import { NextRequest, NextResponse } from "next/server"
import { articles } from "@/lib/articles"

export async function GET(request: NextRequest) {
  try {
    const rawQuery = request.nextUrl.searchParams.get("q") || ""
    const query = decodeURIComponent(rawQuery).toLowerCase().trim()

    
    if (!query || query.length < 2) {
      return NextResponse.json([], {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
        },
      })
    }

    
    const matchedArticles = articles
      .filter((article) => !article.noindex)
      .map((article) => {
        const titleMatch = article.title.toLowerCase().includes(query)
        const categoryMatch = article.category.toLowerCase().includes(query)
        const excerptMatch = article.excerpt.toLowerCase().includes(query)

        
        let score = 0
        if (titleMatch) score += 3
        if (categoryMatch) score += 2
        if (excerptMatch) score += 1

        return {
          article: {
            slug: article.slug,
            title: article.title,
            excerpt: article.excerpt,
            category: article.category,
            image: article.image || null,
          },
          score,
        }
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.article)
      .slice(0, 8)

    return NextResponse.json(matchedArticles, {
      status: 200,
      headers: {
        
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    })
  } catch (error) {
    console.error("Search API Error:", error)
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    )
  }
}