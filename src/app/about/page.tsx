import Image from "next/image"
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

const SITE = "https://www.socialsecurityguidecalc.com"
const FACEBOOK_URL = "https://www.facebook.com/amine.saadi.773/"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Social Security Guide Calc",
  url: `${SITE}/about`,
  description:
    "Social Security Guide Calc is an independent educational site with sourced guides and free calculators for Social Security, Medicare and SSI.",
  mainEntity: {
    "@type": "Organization",
    "@id": `${SITE}/#organization`,
    name: "Social Security Guide Calc",
    url: SITE,
    description:
      "An independent educational website about Social Security, Medicare and related benefits.",
    founder: {
      "@type": "Person",
      "@id": `${SITE}/#amine-saadi`,
      name: "Amine Saadi",
      image: `${SITE}/amine-saadi.jpg`,
      sameAs: [FACEBOOK_URL],
    },
    sameAs: [FACEBOOK_URL],
  },
}

const h2 = "mt-12 text-2xl font-bold text-[#071530]"
const p = "mt-4 leading-7 text-slate-700"
const ul = "mt-5 list-disc space-y-3 pl-6 leading-7 text-slate-700"
const a = "font-medium text-blue-700 underline hover:text-blue-900"
const lead = "font-semibold text-[#071530]"

const standards = [
  {
    label: "Official sources",
    text: "Figures and rules come from SSA, CMS, IRS and BLS publications, and we link them.",
  },
  {
    label: "Plain language",
    text: "Worked examples, stated assumptions and no sales pressure.",
  },
  {
    label: "Dated figures",
    text: "Every number names the year it applies to, and guides show when they were last reviewed.",
  },
  {
    label: "Independent",
    text: "Advertising never changes what we publish or how we describe a program.",
  },
  {
    label: "Educational only",
    text: "General education, not financial, legal or tax advice.",
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-900">
          Home
        </Link>
        <span aria-hidden="true" className="mx-2 text-slate-300">
          /
        </span>
        <span aria-current="page" className="font-semibold text-slate-900">
          About
        </span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          {/* Author card */}
          <header className="flex flex-col items-start gap-6 rounded-2xl bg-[#071530] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <Image
              src="/amine-saadi.jpg"
              alt="Portrait of Amine Saadi"
              width={96}
              height={96}
              priority
              className="h-24 w-24 shrink-0 rounded-full border-4 border-[#e4b325] object-cover object-top"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#e4b325]">
                Author &amp; founder
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                Amine Saadi
              </h1>
              <p className="mt-1 text-slate-200">
                Founder and author, Social Security Guide Calc
              </p>
            </div>
          </header>

          <h2 className={h2}>About Social Security Guide Calc</h2>
          <p className={p}>
            Social Security Guide Calc is an independent educational website
            that helps people in the United States understand Social Security,
            Medicare and related benefits. We publish plain-language guides,
            current program figures and free calculators, so you can make
            better-informed decisions about when to claim, what to expect and
            where to get official help.
          </p>
          <p className={p}>
            Official information is accurate, but it is spread across several
            agencies and written in formal language. We bring the key facts
            together, explain them with worked examples, and link you back to
            the official source so you can confirm every detail.
          </p>

          <h2 className={h2}>What you will find here</h2>
          <ul className={ul}>
            <li>
              <span className={lead}>Guides:</span> retirement benefits, spousal
              and survivor benefits, disability (SSDI), Supplemental Security
              Income (SSI), Medicare and the taxes that can apply to benefits.
            </li>
            <li>
              <span className={lead}>Calculators:</span> estimate a retirement
              benefit, compare claiming ages, check the earnings test, estimate
              taxes on benefits and Medicare costs, and plan a visit to a Social
              Security office.
            </li>
            <li>
              <span className={lead}>Annual updates:</span> new figures each
              time the government publishes them, such as the cost-of-living
              adjustment (COLA), the taxable maximum, earnings limits and SSI
              payment amounts.
            </li>
          </ul>

          <h2 className={h2}>How we create and check our content</h2>
          <ul className={ul}>
            <li>
              <span className={lead}>Official sources come first.</span> Our
              figures and rules come from the Social Security Administration
              (SSA), the Centers for Medicare &amp; Medicaid Services (CMS), the
              Internal Revenue Service (IRS), the Bureau of Labor Statistics and
              the text of the law. See the full{" "}
              <Link href="/sources" className={a}>
                list of sources
              </Link>
              .
            </li>
            <li>
              <span className={lead}>Numbers are tied to a year.</span> We state
              which year a figure applies to, and our guides show when they were
              last reviewed.
            </li>
            <li>
              <span className={lead}>Examples are labeled as examples.</span>{" "}
              Where we calculate an illustration, we show the inputs and
              assumptions so you can follow the math. Our{" "}
              <Link href="/methodology" className={a}>
                methodology page
              </Link>{" "}
              explains how each calculator works and what it leaves out.
            </li>
            <li>
              <span className={lead}>We update when the rules change.</span>{" "}
              When SSA, CMS or the IRS publish new figures, we review the pages
              they affect.
            </li>
            <li>
              <span className={lead}>We correct mistakes.</span> See
              &quot;Corrections and feedback&quot; below and our{" "}
              <Link href="/editorial-standards" className={a}>
                editorial standards
              </Link>
              .
            </li>
          </ul>

          <h2 className={h2}>About our calculators</h2>
          <p className={p}>
            Our calculators are educational tools. They apply published SSA
            formulas to the information you enter, and the results are
            estimates, not official determinations. For your own earnings record
            and personalized estimates, use your my Social Security account at{" "}
            <a
              href="https://www.ssa.gov"
              target="_blank"
              rel="noopener noreferrer"
              className={a}
            >
              ssa.gov
            </a>
            . Our tools do not file claims, and they are not connected to your
            Social Security record. They run in your browser and do not require
            an account.
          </p>

          <h2 className={h2}>Independence and disclosures</h2>
          <p className={p}>
            <span className={lead}>We are not a government website.</span>{" "}
            Social Security Guide Calc is not affiliated with, endorsed by or
            operated by the Social Security Administration, Medicare, the IRS or
            any other government agency.
          </p>
          <p className={p}>
            <span className={lead}>We do not give personal advice.</span> Our
            content is for general education and is not financial, legal or tax
            advice. For decisions about your situation, speak with a qualified
            professional or contact the agency directly.
          </p>
          <p className={p}>
            <span className={lead}>We do not handle applications.</span> We do
            not file benefit claims, and we never charge a fee for an official
            government service. SSA services, such as replacing a Social
            Security card, are free.
          </p>
          <p className={p}>
            <span className={lead}>Advertising.</span> The site may display
            advertisements to help cover the cost of running it. Advertising
            does not influence what we publish or how we describe a product or
            program. See our{" "}
            <Link href="/ads-disclosure" className={a}>
              advertising disclosure
            </Link>
            .
          </p>

          <h2 className={h2}>Corrections and feedback</h2>
          <p className={p}>
            Found an error, an outdated figure or something unclear? Please tell
            us through our{" "}
            <Link href="/contact" className={a}>
              contact page
            </Link>{" "}
            and include the page address and, if you can, a link to the official
            source. We review every report, and we correct confirmed errors and
            update the page&apos;s review date.
          </p>

          <div className="mt-12 border-t border-slate-200 pt-2">
            <h2 className="mt-8 text-2xl font-bold text-[#071530]">
              Where to get official help
            </h2>
            <ul className="mt-5 space-y-3 leading-7 text-slate-700">
              <li>
                <span className={lead}>Social Security Administration:</span>{" "}
                <a
                  href="https://www.ssa.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={a}
                >
                  ssa.gov
                </a>{" "}
                or 1-800-772-1213 (TTY 1-800-325-0778)
              </li>
              <li>
                <span className={lead}>Your personal record and estimates:</span>{" "}
                the my Social Security account at{" "}
                <a
                  href="https://www.ssa.gov/myaccount/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={a}
                >
                  ssa.gov/myaccount
                </a>
              </li>
              <li>
                <span className={lead}>Medicare:</span>{" "}
                <a
                  href="https://www.medicare.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={a}
                >
                  medicare.gov
                </a>
              </li>
              <li>
                <span className={lead}>Federal taxes:</span>{" "}
                <a
                  href="https://www.irs.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={a}
                >
                  irs.gov
                </a>
              </li>
            </ul>
          </div>

          <h2 className={h2}>Connect with Amine Saadi</h2>
          <ul className="mt-5 space-y-3 leading-7 text-slate-700">
            <li>
              <span className={lead}>Email:</span>{" "}
              <a href="mailto:contact@socialsecurityguidecalc.com" className={a}>
                contact@socialsecurityguidecalc.com
              </a>
            </li>
            <li>
              <span className={lead}>Facebook:</span>{" "}
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={a}
              >
                facebook.com/amine.saadi.773
              </a>
            </li>
          </ul>

          <p className="mt-12 text-sm leading-6 text-slate-600">
            Last reviewed: December 2026.
          </p>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="border-b border-slate-200 pb-3 text-sm font-bold uppercase tracking-wide text-[#071530]">
              Editorial standards
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Everything on Social Security Guide Calc follows these standards.
            </p>
            <dl className="mt-4 space-y-4">
              {standards.map((s) => (
                <div
                  key={s.label}
                  className="border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                >
                  <dt className="text-sm font-bold text-slate-900">{s.label}</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-700">
                    {s.text}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 space-y-2 text-sm">
              <li>
                <Link href="/editorial-standards" className={a}>
                  Read the full standards
                </Link>
              </li>
              <li>
                <Link href="/methodology" className={a}>
                  How our calculators work
                </Link>
              </li>
              <li>
                <Link href="/sources" className={a}>
                  Sources we rely on
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
