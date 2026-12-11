"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { ArrowLeft, DollarSign, Info, ShieldAlert, TrendingUp, BookOpen, ExternalLink, HelpCircle } from "lucide-react"
import { WhyTrustCalculator } from "@/components/ui/WhyTrustCalculator"
import { RelatedGuides } from "@/components/RelatedTools"
import { getSsaParams } from "@/lib/data"
import { EARNINGS_TEST_EXAMPLE } from "@/lib/data/calculator-examples"
import { calculateEarningsTest } from "@/lib/earnings-test"

const SSA_2026 = getSsaParams(2026)
const SSA_2027 = getSsaParams(2027)
const EARNINGS_TEST_ROWS = [
  { year: SSA_2026.year, params: SSA_2026 },
  { year: SSA_2027.year, params: SSA_2027 },
].flatMap(({ year, params }) => [
  {
    year,
    circumstance: "Under FRA all year",
    limit: params.earningsTest.beforeFRA,
    withholdingAmount: params.earningsTest.withholdingAmount,
    ratio: params.earningsTest.beforeFRAWithholdingRatio,
  },
  {
    year,
    circumstance: "Reaching FRA this year",
    limit: params.earningsTest.yearOfFRA,
    withholdingAmount: params.earningsTest.withholdingAmount,
    ratio: params.earningsTest.yearOfFRAWithholdingRatio,
  },
])
const earningsExample = calculateEarningsTest(
  EARNINGS_TEST_EXAMPLE.annualEarnings,
  EARNINGS_TEST_EXAMPLE.reachedFraThisYear,
  SSA_2026.earningsTest,
)

export default function EarningsTestCalculator() {
  // Input states
  const [selectedYear, setSelectedYear] = useState<2026 | 2027>(2027)
  const [annualEarnings, setAnnualEarnings] = useState<string>(
    String(EARNINGS_TEST_EXAMPLE.annualEarnings),
  )
  const [reachedFraThisYear, setReachedFraThisYear] = useState<boolean>(false)

  const activeParams = selectedYear === 2027 ? SSA_2027 : SSA_2026

  // Calculated results
  const result = useMemo(() => {
    const earnings = Math.max(0, Number.parseFloat(annualEarnings) || 0)
    return calculateEarningsTest(
      earnings,
      reachedFraThisYear,
      activeParams.earningsTest,
    )
  }, [annualEarnings, reachedFraThisYear, activeParams])

  const safePercentage = Math.max(0, Math.round((100 - result.percentageWithheld) * 10) / 10)

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container-site max-w-5xl mx-auto px-4">

        {/* Navigation Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-amber-600 transition-colors mb-6 group"
        >
          <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
        </Link>
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="underline underline-offset-2 hover:text-amber-700">Home</Link></li>
            <li aria-hidden="true">&gt;</li>
            <li><Link href="/calculators" className="underline underline-offset-2 hover:text-amber-700">Calculators</Link></li>
            <li aria-hidden="true">&gt;</li>
            <li aria-current="page" className="font-semibold text-[#071530]">Earnings Test</li>
          </ol>
        </nav>

        {/* Header Hero Section */}
        <div className="relative bg-[#071530] text-white p-6 sm:p-10 rounded-3xl shadow-md mb-8 overflow-hidden">
          <div className="absolute right-6 bottom-0 top-0 my-auto h-40 w-40 text-white/5 pointer-events-none hidden md:flex items-center justify-center">
            <TrendingUp size={160} strokeWidth={1} />
          </div>

          <div className="relative z-10 max-w-3xl text-left">
            <span className="bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-amber-500/20 inline-block mb-3">
              Premium Financial Tool
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-playfair mb-4 leading-tight text-white tracking-tight">
              Social Security Earnings Test Calculator
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Estimate how covered wages and net self-employment income may affect retirement benefits before full retirement age using the official 2026 and 2027 SSA limits.
            </p>
          </div>
        </div>

        <WhyTrustCalculator />

        {/* Calculator Grid */}
        <div className="grid lg:grid-cols-12 gap-8 mb-12 items-start">

          {/* User Input Section */}
          <div className="bg-white border border-slate-200/70 p-6 sm:p-8 rounded-3xl shadow-sm lg:col-span-5 flex flex-col gap-6">
            <h2 className="text-xl font-bold text-[#071530] border-b border-slate-100 pb-4 flex items-center gap-2">
              <DollarSign size={20} className="text-amber-500 bg-amber-500/10 p-0.5 rounded-md" />
              1. Your Financial Input
            </h2>

            {/* Year Selector */}
            <fieldset>
              <legend className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select SSA Limit Year
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {([2026, 2027] as const).map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    aria-pressed={selectedYear === yr}
                    className={`rounded-xl border px-3 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                      selectedYear === yr
                        ? "border-amber-500 bg-amber-50 text-amber-900"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {yr} Limits
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Annual Income Input */}
            <div>
              <label htmlFor="wages-input" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                Estimated Annual Income ($)
                <span className="group relative cursor-pointer text-slate-400 hover:text-slate-600" tabIndex={0} aria-label="Income details">
                  <HelpCircle size={14} />
                  <span role="tooltip" className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-slate-900 text-white text-[10px] p-2 rounded shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-focus:opacity-100 transition-opacity font-normal normal-case z-30">
                    Includes pre-tax wages, salary, and net self-employment income. Passive investments do not count.
                  </span>
                </span>
              </label>
              <div className="relative mt-1 rounded-xl shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 font-medium">
                  $
                </div>
                <input
                  id="wages-input"
                  type="number"
                  min="0"
                  value={annualEarnings}
                  onChange={e => setAnnualEarnings(e.target.value)}
                  onFocus={(e) => e.target.select()}
                  placeholder={`e.g. ${EARNINGS_TEST_EXAMPLE.annualEarnings.toLocaleString()}`}
                  required
                  className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-9 pr-4 py-3.5 text-base font-semibold text-slate-800 focus:outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 transition-all font-mono"
                />
              </div>
            </div>

            {/* FRA Milestone Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                2. Full Retirement Age (FRA) Milestone
              </label>
              <div className="space-y-3">
                <label htmlFor="fra-under" className="flex items-start gap-3 p-3.5 border border-slate-100 rounded-xl bg-slate-50/30 hover:bg-slate-50 cursor-pointer transition-colors group">
                  <input
                    id="fra-under"
                    type="radio"
                    name="fraStatusGroup"
                    checked={!reachedFraThisYear}
                    onChange={() => setReachedFraThisYear(false)}
                    className="accent-[#071530] mt-0.5 h-4 w-4"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-slate-800 group-hover:text-[#071530]">Under FRA All Year</span>
                    <span className="block text-xs text-slate-400 mt-0.5">Subject to the ${activeParams.earningsTest.beforeFRA.toLocaleString()} annual limit ({selectedYear}).</span>
                  </div>
                </label>

                <label htmlFor="fra-reached" className="flex items-start gap-3 p-3.5 border border-slate-100 rounded-xl bg-slate-50/30 hover:bg-slate-50 cursor-pointer transition-colors group">
                  <input
                    id="fra-reached"
                    type="radio"
                    name="fraStatusGroup"
                    checked={reachedFraThisYear}
                    onChange={() => setReachedFraThisYear(true)}
                    className="accent-[#071530] mt-0.5 h-4 w-4"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-slate-800 group-hover:text-[#071530]">Reaching FRA This Year</span>
                    <span className="block text-xs text-slate-400 mt-0.5">Subject to the ${activeParams.earningsTest.yearOfFRA.toLocaleString()} annual limit ({selectedYear}).</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Dynamic Results Card */}
          <div className="lg:col-span-7 flex flex-col gap-6 h-full">
            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col justify-between h-full min-h-[420px]">

              {result.withheld > 0 ? (
                <div className="space-y-6">
                  <div className="text-center sm:text-left flex flex-col sm:flex-row items-center gap-4 border-b border-slate-100 pb-5">
                    <div className="p-3 bg-rose-50 rounded-2xl text-rose-500">
                      <ShieldAlert size={32} />
                    </div>
                    <div className="text-center sm:text-left">
                      <span className="text-xs font-bold text-rose-500 uppercase tracking-widest block mb-0.5">
                        Estimated {selectedYear} Annual Benefit Withheld
                      </span>
                      <div className="text-4xl font-black text-rose-600 font-mono tracking-tight">
                        ${result.withheld.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Visual Bar Breakdown */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Visualizing Income Breakdown</h3>
                    <div className="h-7 w-full rounded-full bg-slate-100 overflow-hidden flex border border-slate-200/50 p-0.5">
                      <div
                        style={{ width: `${Math.max(0, safePercentage)}%` }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-l-full transition-all duration-500 shadow-inner"
                      />
                      <div
                        style={{ width: `${result.percentageWithheld}%` }}
                        className="h-full bg-gradient-to-r from-rose-500 to-pink-500 rounded-r-full transition-all duration-500 shadow-inner"
                      />
                    </div>
                    <div className="flex justify-between items-center mt-3 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                        <span className="text-slate-500 font-medium">Safe Portion ({safePercentage}%)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                        <span className="text-slate-500 font-medium">Withheld Amount ({result.percentageWithheld}%)</span>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Numbers */}
                  <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                    <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-100">
                      <span className="text-xs text-slate-400 block mb-1">Allowed {selectedYear} Limit:</span>
                      <span className="font-bold text-slate-800 font-mono text-sm sm:text-base">${result.limit.toLocaleString()}</span>
                    </div>
                    <div className="bg-rose-50/30 p-4 rounded-xl border border-rose-100/50">
                      <span className="text-xs text-rose-500 block mb-1">Excess Earnings:</span>
                      <span className="font-bold text-rose-600 font-mono text-sm sm:text-base">${result.excess.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="bg-[#071530]/5 text-[#071530] text-xs leading-relaxed p-3.5 rounded-xl border border-[#071530]/10 font-medium flex items-start gap-2">
                    <Info size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    <span>{result.rule}</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center my-auto py-6">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-sm">
                    🎉
                  </div>
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block mb-1">
                    No Payouts Withheld ({selectedYear})
                  </span>
                  <div className="text-3xl font-black text-[#071530] tracking-tight mb-3">
                    Statutory Safe Zone
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed max-w-sm px-2">
                    Your projected income is safely under the {selectedYear} regulatory limit of <strong className="font-mono text-[#071530] font-bold">${result.limit.toLocaleString()}</strong>. You will retain {safePercentage}% of your Social Security checks.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>

        <article className="prose prose-slate max-w-none bg-white border border-slate-200/60 p-6 sm:p-10 rounded-3xl shadow-sm text-left mt-12">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="text-amber-500" size={24} />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Calculator details</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071530] mb-5">How the Social Security retirement earnings test works</h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
            The retirement earnings test estimates how much of a retirement benefit may be withheld when someone receives benefits and has earnings before full retirement age (FRA). It does not prevent you from working or receiving benefits. The result depends on annual earned income and whether you are below FRA for the full year or reach FRA during the year. The limits below are read directly from the SSA data used by this calculator.
          </p>
          <div className="overflow-x-auto mb-6 rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="border-b border-slate-200 px-4 py-3 text-left font-bold text-slate-700">Year</th>
                  <th className="border-b border-slate-200 px-4 py-3 text-left font-bold text-slate-700">Circumstance</th>
                  <th className="border-b border-slate-200 px-4 py-3 text-left font-bold text-slate-700">Annual earnings limit</th>
                  <th className="border-b border-slate-200 px-4 py-3 text-left font-bold text-slate-700">Withholding estimate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EARNINGS_TEST_ROWS.map((row) => (
                  <tr key={`${row.year}-${row.circumstance}`} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-medium text-slate-600">{row.year}</td>
                    <td className="px-4 py-3 font-medium text-slate-600">{row.circumstance}</td>
                    <td className="px-4 py-3 font-semibold font-mono text-slate-600">${row.limit.toLocaleString()}</td>
                    <td className="px-4 py-3 text-slate-600">${row.withholdingAmount} withheld per ${row.ratio} above the limit</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="text-xl font-bold text-[#071530] mb-3">Worked example from the calculator code</h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
            In an illustrative {SSA_2026.year} scenario, annual covered earnings of ${EARNINGS_TEST_EXAMPLE.annualEarnings.toLocaleString()} are compared with the under-FRA limit. The calculation finds ${earningsExample.excess.toLocaleString()} above the limit and estimates ${earningsExample.withheld.toLocaleString()} withheld using the rule that withholds $${SSA_2026.earningsTest.withholdingAmount} for each $${SSA_2026.earningsTest.beforeFRAWithholdingRatio} earned above the limit. These results are computed by the same function as the calculator; they are not manually supplied examples.
          </p>
          <h3 className="text-xl font-bold text-[#071530] mb-3">Inputs, assumptions, and limits</h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
            Enter expected annual wages or net self-employment income, then choose the FRA circumstance that matches the calendar year. The earnings test generally counts wages and net earnings from self-employment, not pensions, investments, or other unearned income. This tool applies one annual limit to the total you enter; it does not prorate by month, determine which individual checks SSA will withhold, or calculate your final benefit after SSA reviews your record.
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
            The estimated withholding is not a permanent tax or a calculation of your lifetime benefit. SSA can adjust a retirement benefit after FRA to account for months withheld under the test. Once you reach FRA, the earnings test no longer reduces benefits because of earnings. For your exact FRA, use the <Link href="/calculators/retirement-age" className="text-amber-600 font-semibold underline hover:text-amber-800">retirement age calculator</Link>, and confirm any decision with your Social Security record.
          </p>
          <section aria-labelledby="earnings-test-faq" className="mb-6">
            <h3 id="earnings-test-faq" className="text-xl font-bold text-[#071530] mb-3">Frequently asked questions</h3>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <div><h4 className="font-bold text-slate-900">What earnings count?</h4><p>Wages from employment and net earnings from self-employment count. Pensions, investment income, interest, and other unearned income are not included in this retirement earnings-test estimate.</p></div>
              <div><h4 className="font-bold text-slate-900">Which limit should I use?</h4><p>Choose the under-FRA option if you remain below FRA for the entire year. Choose the year-of-FRA option if you reach FRA during that calendar year; the higher limit applies to earnings before the FRA month.</p></div>
              <div><h4 className="font-bold text-slate-900">Are withheld benefits lost?</h4><p>No. SSA may adjust the benefit at FRA to credit months when benefits were withheld. The calculator does not estimate the timing or amount of that later adjustment.</p></div>
              <div><h4 className="font-bold text-slate-900">Does this estimate show my exact payment schedule?</h4><p>No. It estimates annual withholding from your inputs. SSA determines the actual withholding schedule and benefit amount using your record.</p></div>
            </div>
          </section>
          <p className="text-xs font-semibold text-slate-500">Last reviewed: December 2026</p>
          <h3 className="mt-3 text-sm font-bold text-[#071530]">Sources</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
            <li><a href={SSA_2026.earningsTestSource} target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-600">SSA {SSA_2026.year} retirement earnings test limits <ExternalLink size={10} className="inline" /></a></li>
            <li><a href={SSA_2027.earningsTestSource} target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-600">SSA source for {SSA_2027.year} parameters <ExternalLink size={10} className="inline" /></a></li>
            <li><a href="https://www.ssa.gov/benefits/retirement/planner/whileworking.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-600">SSA: How work affects your benefits <ExternalLink size={10} className="inline" /></a></li>
          </ul>
        </article>

        <RelatedGuides
          guides={[
            {
              href: "/blog/social-security-earnings-test-limit",
              label: "Working while receiving Social Security benefits",
            },
            {
              href: "/blog/social-security-early-retirement-penalty-62",
              label: "The impact of claiming Social Security at 62",
            },
            {
              href: "/blog/social-security-full-retirement-age-2027",
              label: "Full retirement age by birth year",
            },
          ]}
        />
      </div>
    </div>
  )
}