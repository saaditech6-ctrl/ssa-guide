import { ArrowLeft, BookOpen, Calculator, ChevronRight, GraduationCap, Calendar, Clock, UserCheck } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

const LAST_REVIEWED = "2026-12-12"

export const metadata: Metadata = {
  title: { absolute: "Social Security Basics: Getting Started Guide (2026–2027)" },
  description: "Learn how Social Security works, work credit requirements ($1,890 in 2026; $1,970 in 2027), how benefits are calculated, and how to apply.",
  alternates: {
    canonical: "https://www.socialsecurityguidecalc.com/guides/getting-started",
  },
  openGraph: {
    title: "Social Security Basics: The Complete Getting Started Guide",
    description: "Understand Social Security credits, PIA calculations, Full Retirement Age (FRA), and application procedures.",
    url: "https://www.socialsecurityguidecalc.com/guides/getting-started",
    type: "article",
    publishedTime: "2026-01-10T00:00:00.000Z",
    modifiedTime: `${LAST_REVIEWED}T00:00:00.000Z`,
    authors: ["Amine Saadi"],
  },
}

const sections = [
  {
    id: "what-is-social-security",
    title: "What Is Social Security?",
    content: "Social Security is a federal program created in 1935 that provides financial support to retired workers, disabled individuals, and the families of deceased workers. It is funded by payroll taxes paid by workers and employers throughout their careers. More than 71 million Americans receive monthly Social Security benefits."
  },
  {
    id: "earning-credits",
    title: "How Do You Earn Social Security Credits?",
    content: "To qualify for Social Security benefits, you need to earn work credits by paying Social Security taxes. In 2026, you earn one credit for every $1,890 in wages or self-employment income, up to four credits per year ($7,560). In 2027, one credit requires $1,970 in covered earnings ($7,880 for the maximum four credits). Most retirement benefits require 40 credits, equal to about 10 years of work."
  },
  {
    id: "calculating-benefits",
    title: "How Is Your Benefit Calculated?",
    content: "The SSA calculates your benefit using your highest 35 years of earnings, adjusted for wage growth. This produces your Average Indexed Monthly Earnings (AIME). The AIME is then run through a progressive formula using bend points to produce your Primary Insurance Amount (PIA) — the benefit you receive at your Full Retirement Age."
  },
  {
    id: "when-to-claim",
    title: "When Can You Start Receiving Benefits?",
    content: "You can begin receiving retirement benefits as early as age 62, though your monthly payment is permanently reduced. Claiming at your Full Retirement Age (66 to 67 depending on birth year; 67 for anyone born in 1960 or later) gives you 100% of your PIA. Delaying past full retirement age earns Delayed Retirement Credits of 8% per year up to age 70 — giving people with an FRA of 67 up to 24% more per month (or up to 32% for earlier birth cohorts with an FRA of 66)."
  },
  {
    id: "how-to-apply",
    title: "How to Apply for Social Security",
    content: "You can apply online at SSA.gov, by calling 1-800-772-1213, or by visiting your local SSA office by appointment. The SSA recommends applying up to four months before you want benefits to start. You will need your Social Security number, proof of age, W-2 forms or self-employment tax returns, and bank account information for direct deposit."
  },
  {
    id: "key-takeaways",
    title: "Key Takeaways",
    content: "Social Security is a core pillar of retirement income for most Americans. Understanding your Full Retirement Age, your PIA, and the impact of claiming age is essential to making the most of your benefits. Use our free calculators to estimate your benefit at any claiming age."
  }
]

export default function GettingStartedPage() {
  const baseUrl = "https://www.socialsecurityguidecalc.com"

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${baseUrl}/guides/getting-started#article`,
        "isPartOf": {
          "@type": "WebPage",
          "@id": `${baseUrl}/guides/getting-started`
        },
        "headline": "Social Security Basics: The Complete Getting Started Guide",
        "description": "Comprehensive beginner guide explaining Social Security eligibility, credits, PIA formula, and claiming strategies.",
        "author": {
          "@type": "Person",
          "name": "Amine Saadi",
          "url": baseUrl
        },
        "publisher": {
          "@type": "Organization",
          "name": "Social Security Guide Calc",
          "url": baseUrl
        },
        "datePublished": "2026-01-10",
        "dateModified": LAST_REVIEWED,
        "mainEntityOfPage": `${baseUrl}/guides/getting-started`
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/guides/getting-started#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How do you earn Social Security credits in 2026 and 2027?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In 2026, you earn one work credit for every $1,890 in covered earnings, up to 4 credits per year ($7,560). In 2027, one credit requires $1,970 in covered earnings ($7,880 for 4 credits)."
            }
          },
          {
            "@type": "Question",
            "name": "How many credits are needed to qualify for retirement benefits?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Most workers need 40 credits (equivalent to approximately 10 years of covered work) to qualify for Social Security retirement benefits."
            }
          },
          {
            "@type": "Question",
            "name": "How does delaying Social Security until age 70 affect benefits?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Delaying benefits past your Full Retirement Age earns Delayed Retirement Credits of 8% per year up to age 70 — up to a 24% increase for those born in 1960 or later (FRA 67), and up to 32% for earlier cohorts with an FRA of 66."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/guides/getting-started#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": baseUrl
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Guides",
            "item": `${baseUrl}/guides`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Social Security Basics",
            "item": `${baseUrl}/guides/getting-started`
          }
        ]
      }
    ]
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="bg-gradient-to-br from-[#071530] via-[#0b2045] to-[#102e60] py-14 text-white">
        <div className="container-site max-w-5xl mx-auto px-4">
          <Link href="/guides" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors mb-6 group">
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" /> All Guides
          </Link>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-amber-400 block w-fit mb-3">
            Beginner
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold font-playfair mb-4 leading-tight max-w-3xl text-white">
            Social Security Basics: The Complete Getting Started Guide
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Everything you need to know about Social Security — how it works, who qualifies, and how to maximize your benefits.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-slate-400 text-[11px] sm:text-xs font-medium tracking-wide mt-6 border-t border-white/10 pt-4">
            <span className="flex items-center gap-1.5 text-slate-200 font-semibold">
              <UserCheck size={14} className="text-amber-400" /> By Amine Saadi
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={13} className="text-slate-400" /> Updated December 2026
            </span>
            <span className="flex items-center gap-1">
              <Clock size={13} className="text-slate-400" /> 10 min read
            </span>
          </div>
        </div>
      </header>

      <div className="container-site max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <article className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200/60 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 mb-8 flex gap-3 items-start">
                <div className="text-amber-600 mt-0.5 flex-shrink-0">
                  <GraduationCap size={18} />
                </div>
                <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-medium m-0">
                  Welcome to Social Security! This foundational guide breaks down the essential terms, 2026–2027 credit thresholds, calculation rules, and timelines you need to know.
                </p>
              </div>

              <div className="space-y-8">
                {sections.map((section) => (
                  <section key={section.id} id={section.id} className="space-y-3">
                    <h2 className="font-playfair text-lg sm:text-xl font-bold text-[#071530] leading-snug">
                      {section.title}
                    </h2>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed m-0">
                      {section.content}
                    </p>
                  </section>
                ))}
              </div>
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#071530] text-white rounded-2xl p-5 shadow-sm border border-white/5">
              <h3 className="font-bold text-xs tracking-wider uppercase text-amber-400 flex items-center gap-2 mb-4 font-sans">
                <Calculator size={15} /> Free Calculators
              </h3>
              <div className="flex flex-col">
                {[
                  { label: "Benefits Estimator", href: "/calculators/benefits-estimator" },
                  { label: "Retirement Age", href: "/calculators/retirement-age" },
                  { label: "Break-Even Calculator", href: "/calculators/break-even" },
                ].map((l, i) => (
                  <Link
                    key={i}
                    href={l.href}
                    className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-amber-400 transition-colors py-3 border-b border-white/5 last:border-none flex justify-between items-center group"
                  >
                    <span>{l.label}</span>
                    <ChevronRight size={14} className="text-slate-400 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-xs text-[#071530] uppercase tracking-wider flex items-center gap-2 mb-4 font-sans">
                <BookOpen size={15} className="text-amber-500" /> Recommended Guides
              </h3>
              <div className="flex flex-col">
                {[
                  { label: "Retirement Benefits", href: "/guides/retirement" },
                  { label: "Disability (SSDI)", href: "/guides/disability" },
                  { label: "Medicare Guide", href: "/guides/medicare" },
                  { label: "Spousal Benefits", href: "/guides/spousal-benefits" },
                ].map((l, i) => (
                  <Link
                    key={i}
                    href={l.href}
                    className="text-xs sm:text-sm text-slate-600 hover:text-amber-600 transition-colors py-2.5 border-b border-slate-100 last:border-none flex items-center justify-between group"
                  >
                    <span className="font-semibold">{l.label}</span>
                    <ChevronRight size={14} className="text-slate-300 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}