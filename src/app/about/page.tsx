import Link from "next/link"
import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "About Social Security Guide Calc",
  description:
    "Social Security Guide Calc is an independent educational site with sourced guides and free calculators for Social Security, Medicare and SSI.",
  path: "/about",
  absoluteTitle: true,
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About Social Security Guide Calc",
  "url": "https://www.socialsecurityguidecalc.com/about",
  "description": "Social Security Guide Calc is an independent educational site with sourced guides and free calculators for Social Security, Medicare and SSI.",
  "mainEntity": {
    "@type": "Organization",
    "name": "Social Security Guide Calc",
    "url": "https://www.socialsecurityguidecalc.com",
    "description": "An independent educational website about Social Security, Medicare and related benefits.",
    "sameAs": [
      "https://www.facebook.com/amine.saadi.773/",
      "https://www.amazon.com/author/aminesaadi"
    ]
  }
}

const h2 = "text-2xl font-bold text-gray-900"
const p = "mt-4 leading-7 text-gray-700"
const ul = "mt-5 list-disc space-y-3 pl-6 leading-7 text-gray-700"
const a = "font-medium text-blue-700 underline hover:text-blue-900"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h1 className="text-4xl font-bold tracking-tight text-gray-900">
        About Social Security Guide Calc
      </h1>

      <p className="mt-6 text-lg leading-8 text-gray-700">
        Social Security Guide Calc is an independent educational website that helps
        people in the United States understand Social Security, Medicare and
        related benefits. We publish plain-language guides, current program
        figures and free calculators, so you can make better-informed decisions
        about when to claim, what to expect and where to get official help.
      </p>

      <p className="mt-4 text-sm leading-6 text-gray-600">
        Founded and authored by{" "}
        <a
          href="https://www.amazon.com/author/aminesaadi"
          target="_blank"
          rel="noopener noreferrer"
          className={a}
        >
          Amine Saadi
        </a>
        , financial content creator and Amazon-published author.
      </p>

      <section className="mt-12">
        <h2 className={h2}>What you will find here</h2>
        <ul className={ul}>
          <li>
            Guides on retirement benefits, spousal and survivor benefits,
            disability (SSDI), Supplemental Security Income (SSI), Medicare and
            the taxes that can apply to benefits.
          </li>
          <li>
            Calculators for estimating a retirement benefit, comparing claiming
            ages, checking the earnings test, estimating taxes on benefits,
            estimating Medicare costs and finding a Social Security office.
          </li>
          <li>
            Annual updates each time the government publishes new figures, such
            as the cost-of-living adjustment (COLA), the taxable maximum,
            earnings limits and SSI payment amounts.
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Why this site exists</h2>
        <p className={p}>
          Official information about Social Security is accurate, but it is
          spread across several agencies and written in formal language. We bring
          the key facts together, explain them with worked examples, and link you
          back to the official source so you can confirm every detail.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={h2}>How we create and check our content</h2>
        <ul className={ul}>
          <li>
            Official sources come first. Our figures and rules come from the
            Social Security Administration (SSA), the Centers for Medicare &amp;
            Medicaid Services (CMS), the Internal Revenue Service (IRS), the
            Bureau of Labor Statistics and the text of the law. We link our
            sources in our articles.
          </li>
          <li>
            Numbers are tied to a year. We state which year a figure applies to,
            and our guides show when they were last reviewed.
          </li>
          <li>
            Examples are labeled as examples. Where we calculate an illustration,
            we show the inputs and assumptions so you can follow the math.
          </li>
          <li>
            We update when the rules change. When SSA, CMS or the IRS publish new
            figures, we review the pages they affect.
          </li>
          <li>
            We correct mistakes. See &quot;Corrections and feedback&quot; below,
            and our{" "}
            <Link href="/editorial-standards" className={a}>
              editorial standards
            </Link>
            .
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className={h2}>About our calculators</h2>
        <p className={p}>
          Our calculators are educational tools. They apply published SSA
          formulas to the information you enter, and the results are estimates,
          not official determinations. For your own earnings record and
          personalized estimates, use your my Social Security account at{" "}
          <a href="https://www.ssa.gov" className={a}>
            ssa.gov
          </a>
          . Our tools do not file claims, and they are not connected to your
          Social Security record. They run in your browser and do not require an
          account.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Independence and disclosures</h2>
        <p className={p}>
          We are not a government website. Social Security Guide Calc is not affiliated
          with, endorsed by or operated by the Social Security Administration,
          Medicare, the IRS or any other government agency.
        </p>
        <p className={p}>
          We do not give personal advice. Our content is for general education
          and is not financial, legal or tax advice. For decisions about your
          situation, speak with a qualified professional or contact the agency
          directly.
        </p>
        <p className={p}>
          We do not handle applications. We do not file benefit claims, and we
          never charge a fee for an official government service. SSA services,
          such as replacing a Social Security card, are free.
        </p>
        <p className={p}>
          Advertising. The site may display advertisements to help cover the cost
          of running it. Advertising does not influence what we publish or how we
          describe a product or program. See our{" "}
          <Link href="/ads-disclosure" className={a}>
            advertising disclosure
          </Link>
          .
        </p>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Corrections and feedback</h2>
        <p className={p}>
          Found an error, an outdated figure or something unclear? Please tell us
          through our{" "}
          <Link href="/contact" className={a}>
            contact page
          </Link>{" "}
          and include the page address and, if you can, a link to the official
          source. We review every report, and we correct confirmed errors and
          update the page&apos;s review date.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={h2}>Where to get official help</h2>
        <p className={p}>
          Social Security Administration:{" "}
          <a href="https://www.ssa.gov" className={a}>
            ssa.gov
          </a>{" "}
          or 1-800-772-1213 (TTY 1-800-325-0778)
        </p>
        <p className={p}>
          Your personal record and estimates: the my Social Security account at{" "}
          <a href="https://www.ssa.gov" className={a}>
            ssa.gov
          </a>
        </p>
        <p className={p}>
          Medicare:{" "}
          <a href="https://www.medicare.gov" className={a}>
            medicare.gov
          </a>
        </p>
        <p className={p}>
          Federal taxes:{" "}
          <a href="https://www.irs.gov" className={a}>
            irs.gov
          </a>
        </p>
      </section>

      <p className="mt-12 text-sm leading-6 text-gray-600">
        Last reviewed: December 2026.
      </p>
    </div>
  )
}
