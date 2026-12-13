import { Metadata } from "next"
import { notFound } from "next/navigation"
import { articles, getArticleBySlug } from "@/lib/articles"
import type { Article } from "@/lib/articles"
import { getArticleLastModified } from "@/lib/article-date"
import { generateFAQSchema, generateArticleSchema } from "@/lib/schema"
import ArticleContent from "./ArticleContent"
import { ColaStatus } from "@/components/ColaStatus"
import { RelatedTools } from "@/components/RelatedTools"

const COLA_SLUGS = new Set(["social-security-cola", "cola-updates", "social-security-whats-really-changing-in-2027"])

const DEFAULT_RELATED_TOOLS: Record<
  string,
  NonNullable<Article["relatedTools"]>
> = {
  "COLA Updates": [
    {
      href: "/calculators/benefits-estimator",
      label: "Social Security Benefits Estimator",
      description: "Estimate monthly benefits and compare claiming ages.",
    },
  ],
  "Retirement Planning": [
    {
      href: "/calculators/benefits-estimator",
      label: "Social Security Benefits Estimator",
      description: "Estimate monthly benefits using your earnings and claiming age.",
    },
    {
      href: "/calculators/break-even",
      label: "Social Security Break-Even Calculator",
      description: "Compare estimated benefit totals at different claiming ages.",
    },
    {
      href: "/calculators/retirement-age",
      label: "Full Retirement Age Calculator",
      description: "Find your full retirement age from your birth year.",
    },
  ],
  SSI: [
    {
      href: "/blog/how-to-apply-for-supplemental-security-income",
      label: "How to Apply for Supplemental Security Income",
      description: "Review SSI application steps and what to prepare.",
    },
    {
      href: "/calculators/office-locator",
      label: "Social Security Office Visit Guide",
      description: "Find an SSA office and prepare for an in-person visit.",
    },
  ],
  Medicare: [
    {
      href: "/calculators/medicare-cost",
      label: "Medicare Cost Estimator",
      description: "Estimate Medicare costs using income-related adjustments.",
    },
  ],
  "Tax & Income": [
    {
      href: "/calculators/tax-calculator",
      label: "Social Security Benefits Tax Calculator",
      description: "Estimate how much of your Social Security benefits may be taxable.",
    },
    {
      href: "/calculators/earnings-test",
      label: "Social Security Earnings Test Calculator",
      description: "Estimate how work income may affect benefits before full retirement age.",
    },
  ],
  Taxes: [
    {
      href: "/calculators/tax-calculator",
      label: "Social Security Benefits Tax Calculator",
      description: "Estimate how much of your Social Security benefits may be taxable.",
    },
  ],
  Disability: [
    {
      href: "/calculators/office-locator",
      label: "Social Security Office Visit Guide",
      description: "Find an SSA office and prepare for an in-person visit.",
    },
  ],
  "Account & Applications": [
    {
      href: "/calculators/office-locator",
      label: "Social Security Office Visit Guide",
      description: "Find an SSA office and prepare for an in-person visit.",
    },
  ],
  "Spousal Benefits": [
    {
      href: "/calculators/benefits-estimator",
      label: "Social Security Benefits Estimator",
      description: "Estimate monthly benefits using your earnings and claiming age.",
    },
    {
      href: "/calculators/break-even",
      label: "Social Security Break-Even Calculator",
      description: "Compare estimated benefit totals at different claiming ages.",
    },
  ],
  Retirement: [
    {
      href: "/calculators/benefits-estimator",
      label: "Social Security Benefits Estimator",
      description: "Estimate monthly benefits using your earnings and claiming age.",
    },
  ],
  default: [
    {
      href: "/calculators/benefits-estimator",
      label: "Social Security Benefits Estimator",
      description: "Estimate monthly benefits using your earnings and claiming age.",
    },
  ],
}

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: PageProps
): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    return { title: { absolute: "Article Not Found | Social Security Guide Calc" } }
  }

  const url = `https://www.socialsecurityguidecalc.com/blog/${article.slug}`
  const imageUrl = article.image
    ? article.image.startsWith("http")
      ? article.image
      : `https://www.socialsecurityguidecalc.com${article.image}`
    : undefined

  const keywordList = [
    article.primaryKeyword,
    ...(article.secondaryKeywords ?? []),
    article.category,
    "Social Security",
    "United States",
    "SSA",
  ].filter(Boolean) as string[]

  const finalTitle = article.metaTitle || article.title
  const description = article.metaDescription || article.excerpt

  return {
    title: { absolute: finalTitle },
    description,
    alternates: { canonical: url },
    ...(article.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: finalTitle,
      description,
      url,
      type: "article",
      locale: "en_US",
      siteName: "Social Security Guide Calc",
      publishedTime: article.date,
      modifiedTime: getArticleLastModified(article),
      authors: [article.author || "Social Security Guide Calc"],
      tags: [...new Set(keywordList)],
      images: imageUrl ? [{ url: imageUrl, alt: article.imageAlt, width: 1200, height: 675 }] : undefined,
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title: finalTitle,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  }
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const url = `https://www.socialsecurityguidecalc.com/blog/${article.slug}`
  const faqSchema = generateFAQSchema(article.content)
  const articleSchema = generateArticleSchema(article, url)

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      {/* Article Structural Schema Injection (Server Side) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      
      {/* Dynamic FAQ Schema (Calculated if FAQs exist in the post) */}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {COLA_SLUGS.has(article.slug) && (
        <div className="container-site mx-auto max-w-4xl px-4">
          <ColaStatus />
        </div>
      )}

      {/* Main Interactive Client Component */}
      <ArticleContent article={article} />
      <div className="container-site mx-auto max-w-3xl px-4 pb-8">
        <RelatedTools
          tools={
            article.relatedTools ??
            DEFAULT_RELATED_TOOLS[article.category] ??
            DEFAULT_RELATED_TOOLS.default
          }
          currentPath={`/blog/${article.slug}`}
        />
      </div>
    </div>
  )
}