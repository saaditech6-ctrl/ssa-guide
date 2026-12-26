import Link from "next/link"
import type { Metadata } from "next"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Sources & Official References",
  description:
    "Primary U.S. government publications and annual releases referenced by Social Security Guide Calc.",
  path: "/sources",
  absoluteTitle: true,
})

const sources = [
  {
    name: "Social Security Administration (SSA)",
    href: "https://www.ssa.gov",
    note: "Retirement claiming rules, PIA formulas, COLA, taxable maximum, earnings test, SSDI, and SSI.",
  },
  {
    name: "Centers for Medicare & Medicaid Services (CMS)",
    href: "https://www.cms.gov",
    note: "Medicare premiums, deductibles, and IRMAA brackets.",
  },
  {
    name: "Internal Revenue Service (IRS)",
    href: "https://www.irs.gov",
    note: "Taxation of Social Security benefits and federal filing thresholds.",
  },
  {
    name: "Bureau of Labor Statistics (BLS)",
    href: "https://www.bls.gov/cpi/",
    note: "CPI-W inflation data behind annual cost-of-living adjustments.",
  },
]

export default function SourcesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-900">
          Home
        </Link>
        <span aria-hidden="true" className="mx-2 text-slate-300">
          /
        </span>
        <Link href="/about" className="hover:text-slate-900">
          About
        </Link>
        <span aria-hidden="true" className="mx-2 text-slate-300">
          /
        </span>
        <span aria-current="page" className="font-semibold text-slate-900">
          Sources
        </span>
      </nav>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#071530] sm:text-4xl">
        Sources &amp; Official References
      </h1>
      <p className="mt-4 leading-7 text-slate-700">
        We verify program figures and annual thresholds against primary U.S.
        government publications before updating guides or calculators.
      </p>

      <ul className="mt-6 space-y-4">
        {sources.map((s) => (
          <li
            key={s.href}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline hover:text-blue-900"
            >
              {s.name}
            </a>
            <p className="mt-1 text-sm leading-6 text-slate-700">{s.note}</p>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm text-slate-600">
        See also our{" "}
        <Link
          href="/methodology"
          className="font-medium text-blue-700 underline"
        >
          methodology
        </Link>{" "}
        and{" "}
        <Link
          href="/editorial-standards"
          className="font-medium text-blue-700 underline"
        >
          editorial standards
        </Link>
        .
      </p>
    </div>
  )
}