import type { Metadata } from "next"
import { articles } from "@/lib/articles"
import { buildMetadata } from "@/lib/seo"
import BlogClient from "./BlogClient"
import Link from "next/link"

export const metadata: Metadata = buildMetadata({
  title: "Social Security Blog: Guides, COLA and Medicare Updates",
  description:
    "Plain-language articles on Social Security benefits, COLA, Medicare, SSDI and SSI, with sources from SSA, CMS and the IRS.",
  path: "/blog",
  absoluteTitle: true,
})

export default function BlogPage() {
  const visible = articles.filter((a) => !a.noindex)
  const summaries = visible.map((article) => {
    const summary: Partial<typeof article> = { ...article }
    delete summary.content
    return summary as Omit<typeof article, "content">
  })
  const categories = ["All", ...Array.from(new Set(visible.map((a) => a.category))).sort()]
  return (
    <div className="bg-slate-50 min-h-screen">
      <header className="bg-gradient-to-br from-[#071530] via-[#0b2045] to-[#102e60] py-16 text-white border-b border-white/10">
        <div className="container-site max-w-5xl mx-auto px-4">
          <span className="block text-xs font-bold text-[#e4b325] uppercase tracking-wider mb-2">Expert Insights</span>
          <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Social Security Blog</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            In-depth articles on Social Security benefits, Medicare, retirement planning, and the latest SSA updates — written by{" "}
            <Link href="/about" className="underline font-semibold hover:text-[#e4b325] transition-colors">
              Amine Saadi
            </Link>.
          </p>
        </div>
      </header>
      <BlogClient articles={summaries} categories={categories} />
    </div>
  )
}
