import type { Metadata } from "next"

import Link from "next/link"

import { buildMetadata } from "@/lib/seo"
import { FRA_2027_CHART, FRA_SOURCE } from "@/lib/data/2027"
import { DownloadCsvButton } from "../social-security-2027-numbers/DownloadCsvButton"

export const metadata: Metadata = buildMetadata({
  title: "2027 Social Security FRA Chart",
  description:
    "View the 2027 Social Security full retirement age chart by birth year and compare benefit percentages at ages 62 and 70.",
  path: "/social-security-full-retirement-age-chart",
})

const rows = FRA_2027_CHART.map((row) => ({
  parameter: row.birthYear,
  year2026: "",
  year2027: `${row.fra}; age 62 ${row.age62BenefitPercent.toFixed(2)}%; age 70 ${row.age70BenefitPercent.toFixed(2)}%`,
  sourceUrl: FRA_SOURCE,
}))

const datasetJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  "name": "2027 Social Security Full Retirement Age Chart",
  "description":
    "Social Security full retirement ages and claiming percentages for the 2027 chart.",
  "url":
    "https://www.socialsecurityguidecalc.com/social-security-full-retirement-age-chart",
  "dateModified": "2026-12-04",
  "creator": {
    "@type": "Organization",
    "name": "Social Security Guide Calc",
    "url": "https://www.socialsecurityguidecalc.com",
  },
  "variableMeasured": FRA_2027_CHART.map((row) => ({
    "@type": "PropertyValue",
    "name": row.birthYear,
    "value": `${row.fra}; ${row.age62BenefitPercent}%; ${row.age70BenefitPercent}%`,
  })),
  "license": "https://creativecommons.org/licenses/by/4.0/",
}

export default function SocialSecurityFullRetirementAgeChartPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }}
      />

      <header>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          2027 Social Security Full Retirement Age Chart
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          Find the full retirement age and claiming percentages associated with
          each birth-year group shown in the 2027 chart.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Last reviewed: December 4, 2026
        </p>
      </header>

      <div className="mt-8 flex justify-end">
        <DownloadCsvButton
          rows={rows}
          fileName="social-security-full-retirement-age-chart.csv"
        />
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="border-b border-slate-200 px-4 py-3 font-bold text-slate-800">
                Birth year
              </th>
              <th className="border-b border-slate-200 px-4 py-3 font-bold text-slate-800">
                Full retirement age
              </th>
              <th className="border-b border-slate-200 px-4 py-3 font-bold text-slate-800">
                Benefit at 62
              </th>
              <th className="border-b border-slate-200 px-4 py-3 font-bold text-slate-800">
                Benefit at 70
              </th>
              <th className="border-b border-slate-200 px-4 py-3 font-bold text-slate-800">
                Source
              </th>
            </tr>
          </thead>
          <tbody>
            {FRA_2027_CHART.map((row) => (
              <tr key={row.birthYear} className="odd:bg-white even:bg-slate-50/50">
                <th scope="row" className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-900">
                  {row.birthYear}
                </th>
                <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                  {row.fra}
                </td>
                <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                  {row.age62BenefitPercent.toFixed(2)}%
                </td>
                <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                  {row.age70BenefitPercent.toFixed(2)}%
                </td>
                <td className="border-b border-slate-200 px-4 py-3">
                  <a
                    href={FRA_SOURCE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 underline hover:text-blue-900"
                  >
                    SSA
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-xl font-bold text-slate-900">How to cite this page</h2>
        <p className="mt-3 leading-7 text-slate-700">
          “2027 Social Security Full Retirement Age Chart,” Social Security Guide
          Calc, https://www.socialsecurityguidecalc.com/social-security-full-retirement-age-chart,
          reviewed December 4, 2026.
        </p>
        <p className="mt-4">
          <Link href="/blog/2027-social-security-full-retirement-age-chart" className="font-semibold text-blue-700 underline">
            Read the full 2027 full retirement age guide
          </Link>
        </p>
      </section>
    </div>
  )
}
