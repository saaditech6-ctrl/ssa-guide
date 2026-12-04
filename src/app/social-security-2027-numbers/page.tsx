import type { Metadata } from "next"

import { buildMetadata } from "@/lib/seo"
import { SSA_2026 } from "@/lib/data/2026"
import { COLA_2027, SSA_2027 } from "@/lib/data/2027"
import { DownloadCsvButton } from "./DownloadCsvButton"

export const metadata: Metadata = buildMetadata({
  title: "2027 Social Security Numbers & 2026 Comparison",
  description:
    "Compare official 2027 Social Security COLA, taxable maximum, earnings limits, SSI, PIA bend points and 2026 values.",
  path: "/social-security-2027-numbers",
})

const money = (value: number) => `$${value.toLocaleString("en-US")}`

const rows = [
  {
    parameter: "COLA",
    year2026: `${SSA_2026.colaPercent}%`,
    year2027: `${COLA_2027.colaPercent}%`,
    sourceUrl: COLA_2027.source,
  },
  {
    parameter: "Taxable maximum",
    year2026: money(SSA_2026.taxableMaximum),
    year2027: money(SSA_2027.taxableMaximum),
    sourceUrl: SSA_2027.source,
  },
  {
    parameter: "Earnings test: below FRA",
    year2026: money(SSA_2026.earningsTest.beforeFRA),
    year2027: money(SSA_2027.earningsTest.beforeFRA),
    sourceUrl: SSA_2027.earningsTestSource,
  },
  {
    parameter: "Earnings test: year of FRA",
    year2026: money(SSA_2026.earningsTest.yearOfFRA),
    year2027: money(SSA_2027.earningsTest.yearOfFRA),
    sourceUrl: SSA_2027.earningsTestSource,
  },
  {
    parameter: "SGA: non-blind",
    year2026: `${money(SSA_2026.substantialGainfulActivity.nonBlind)} per month`,
    year2027: `${money(SSA_2027.substantialGainfulActivity.nonBlind)} per month`,
    sourceUrl: SSA_2027.sgaAndSsiSource,
  },
  {
    parameter: "SGA: blind",
    year2026: `${money(SSA_2026.substantialGainfulActivity.blind)} per month`,
    year2027: `${money(SSA_2027.substantialGainfulActivity.blind)} per month`,
    sourceUrl: SSA_2027.sgaAndSsiSource,
  },
  {
    parameter: "Trial work period",
    year2026: `${money(SSA_2026.trialWorkPeriodMonthlyAmount)} per month`,
    year2027: `${money(SSA_2027.trialWorkPeriodMonthlyAmount)} per month`,
    sourceUrl: SSA_2027.sgaAndSsiSource,
  },
  {
    parameter: "Quarter of coverage",
    year2026: money(SSA_2026.quarterOfCoverageAmount),
    year2027: money(SSA_2027.quarterOfCoverageAmount),
    sourceUrl: SSA_2027.source,
  },
  {
    parameter: "Maximum benefit at FRA",
    year2026: `${money(SSA_2026.maximumBenefitAtFullRetirementAge)} per month`,
    year2027: `${money(SSA_2027.maximumBenefitAtFullRetirementAge)} per month`,
    sourceUrl: SSA_2027.maximumBenefitSource,
  },
  {
    parameter: "SSI federal payment: individual",
    year2026: `${money(SSA_2026.supplementalSecurityIncome.individual)} per month`,
    year2027: `${money(SSA_2027.supplementalSecurityIncome.individual)} per month`,
    sourceUrl: SSA_2027.sgaAndSsiSource,
  },
  {
    parameter: "SSI federal payment: eligible couple",
    year2026: `${money(SSA_2026.supplementalSecurityIncome.couple)} per month`,
    year2027: `${money(SSA_2027.supplementalSecurityIncome.couple)} per month`,
    sourceUrl: SSA_2027.sgaAndSsiSource,
  },
  {
    parameter: "PIA bend point 1",
    year2026: money(SSA_2026.piaBendPoints.first),
    year2027: money(SSA_2027.piaBendPoints.first),
    sourceUrl: SSA_2027.source,
  },
  {
    parameter: "PIA bend point 2",
    year2026: money(SSA_2026.piaBendPoints.second),
    year2027: money(SSA_2027.piaBendPoints.second),
    sourceUrl: SSA_2027.source,
  },
]

const datasetJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  "name": "2027 Social Security Numbers and 2026 Comparison",
  "description":
    "Official Social Security 2027 program parameters compared with 2026 values.",
  "url":
    "https://www.socialsecurityguidecalc.com/social-security-2027-numbers",
  "dateModified": "2026-12-04",
  "creator": {
    "@type": "Organization",
    "name": "Social Security Guide Calc",
    "url": "https://www.socialsecurityguidecalc.com",
  },
  "variableMeasured": rows.map((row) => ({
    "@type": "PropertyValue",
    "name": row.parameter,
    "value": `${row.year2026}; ${row.year2027}`,
  })),
  "license": "https://creativecommons.org/licenses/by/4.0/",
}

export default function SocialSecurity2027NumbersPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }}
      />

      <header>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Social Security 2027 Numbers
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          Compare official 2027 Social Security parameters with the 2026 values
          used for benefits and planning.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Last reviewed: December 4, 2026
        </p>
      </header>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          Values are shown exactly as the centralized data files report them.
        </p>
        <DownloadCsvButton
          rows={rows}
          fileName="social-security-2027-numbers.csv"
        />
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="border-b border-slate-200 px-4 py-3 font-bold text-slate-800">
                Parameter
              </th>
              <th className="border-b border-slate-200 px-4 py-3 font-bold text-slate-800">
                2026
              </th>
              <th className="border-b border-slate-200 px-4 py-3 font-bold text-slate-800">
                2027
              </th>
              <th className="border-b border-slate-200 px-4 py-3 font-bold text-slate-800">
                Source
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.parameter} className="odd:bg-white even:bg-slate-50/50">
                <th scope="row" className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-900">
                  {row.parameter}
                </th>
                <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                  {row.year2026}
                </td>
                <td className="border-b border-slate-200 px-4 py-3 text-slate-700">
                  {row.year2027}
                </td>
                <td className="border-b border-slate-200 px-4 py-3">
                  <a
                    href={row.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 underline hover:text-blue-900"
                  >
                    Official source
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
          “2027 Social Security Numbers,” Social Security Guide Calc,
          https://www.socialsecurityguidecalc.com/social-security-2027-numbers,
          reviewed December 4, 2026.
        </p>
      </section>
    </div>
  )
}
