import Link from "next/link"
import { buildMetadata } from "@/lib/seo"
import { articles } from "@/lib/articles"
import { formatArticleDate, getArticleLastModified } from "@/lib/article-date"
import { HeroEstimator } from "@/components/home/HeroEstimator"

export const metadata = buildMetadata({
  title: "Social Security Explained in Plain English | Free Calculators",
  description: "Free Social Security and Medicare calculators and plain-English guides for older Americans: claiming age, payment dates, taxes, work limits and 2027 figures.",
  path: "/",
  absoluteTitle: true,
})

const questions = [
  ["When should I claim: 62, 67 or 70?", "/blog/social-security-age-62-vs-67-vs-70"],
  ["What is my full retirement age?", "/calculators/retirement-age"],
  ["When will I be paid in 2027?", "/blog/social-security-payment-schedule-2027"],
  ["Can I work while collecting benefits?", "/calculators/earnings-test"],
  ["Will my benefits be taxed?", "/calculators/tax-calculator"],
  ["What will Medicare cost me?", "/calculators/medicare-cost"],
]

const topics = [
  ["Retirement", "/guides/retirement", "How your benefit is worked out and when to start it."],
  ["Spouse and survivor", "/guides/spousal-benefits", "What a husband, wife, widow or ex-spouse may receive."],
  ["Disability and SSI", "/guides/disability", "Who may qualify and how to apply."],
  ["Medicare", "/guides/medicare", "What each part covers and when to sign up."],
  ["2027 numbers", "/social-security-2027-numbers", "This year’s raise, limits and amounts in one table."],
  ["Visiting an office", "/calculators/office-locator", "Find your office and know what to bring."],
]

const figures = [
  ["3.6%", "Cost-of-living raise"],
  ["$209.40", "Standard Medicare Part B, per month"],
  ["$25,560", "Yearly work limit before full retirement age"],
  ["$192,300", "Most earnings taxed for Social Security"],
]

const latest = articles
  .filter((a) => !a.noindex)
  .sort((a, b) => getArticleLastModified(b).localeCompare(getArticleLastModified(a)))
  .slice(0, 3)

export default function HomePage() {
  return (
    <>
      <section className="bg-[#eef4f8]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:py-16">
          <div>
            <h1 className="text-4xl font-bold leading-tight text-[#071530] sm:text-5xl">Social Security, explained in plain English</h1>
            <p className="mt-5 max-w-xl text-xl leading-8 text-[#24364f]">Straight answers and free calculators to help you decide with confidence. This is an independent website, not a government agency.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/guides/getting-started" className="rounded-lg border-2 border-[#071530] px-6 py-4 text-lg font-bold text-[#071530] hover:bg-white">Start with the basics</Link>
            </div>
          </div>
          <HeroEstimator />
        </div>
      </section>

      <section aria-labelledby="figures" className="bg-[#071530] text-white">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h2 id="figures" className="text-xl font-bold">2027 at a glance</h2>
          <dl className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {figures.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-slate-200">{label}</dt>
                <dd className="text-3xl font-bold text-[#e4b325]">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5"><Link href="/social-security-2027-numbers" className="underline underline-offset-4">See all 2027 numbers and their sources</Link></p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-bold text-[#071530]">What do you want to know?</h2>
        <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
          {questions.map(([text, href]) => (
            <li key={href} className="border-b border-slate-300">
              <Link href={href} className="block py-5 text-xl font-bold text-[#163d7d] hover:underline">{text}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-3xl font-bold text-[#071530]">Browse by topic</h2>
        <dl className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(([name, href, text]) => (
            <div key={href} className="border-t-4 border-[#e4b325] pt-4">
              <dt><Link href={href} className="text-xl font-bold text-[#071530] underline underline-offset-4">{name}</Link></dt>
              <dd className="mt-2 text-lg text-slate-700">{text}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-14 text-3xl font-bold text-[#071530]">Recently updated articles</h2>
        <ul className="mt-6 grid gap-8 md:grid-cols-3">
          {latest.map((a) => (
            <li key={a.slug} className="border-t border-slate-300 pt-4">
              <Link href={`/blog/${a.slug}`} className="text-xl font-bold text-[#163d7d] hover:underline">{a.title}</Link>
              <p className="mt-2 text-slate-600">Updated {formatArticleDate(getArticleLastModified(a))}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-lg text-slate-700">Read <Link href="/about" className="font-bold underline">who writes this site</Link> (Amine Saadi) and <Link href="/sources" className="font-bold underline">where the figures come from</Link>.</p>
      </section>
    </>
  )
}
