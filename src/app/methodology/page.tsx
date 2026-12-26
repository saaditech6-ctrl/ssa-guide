import Link from "next/link"
import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Methodology",
  description:
    "How Social Security Guide Calc estimates retirement benefits, claiming comparisons, earnings tests, benefit taxes, and Medicare costs.",
  path: "/methodology",
  absoluteTitle: true,
})

const SITE = "https://www.socialsecurityguidecalc.com"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Calculator Methodology",
  url: `${SITE}/methodology`,
  description:
    "How Social Security Guide Calc estimates Social Security benefits, earnings limits, taxes, and Medicare costs.",
}

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-3xl font-bold text-[#071530]">
        Calculator &amp; Guide Methodology
      </h1>
      <p className="mt-4 leading-7 text-slate-700">
        Calculators run in your browser using published SSA, CMS, and IRS
        parameters for educational estimation. See{" "}
        <Link href="/sources" className="underline">
          sources
        </Link>{" "}
        and{" "}
        <Link href="/editorial-standards" className="underline">
          editorial standards
        </Link>
        .
      </p>
    </div>
  )
}