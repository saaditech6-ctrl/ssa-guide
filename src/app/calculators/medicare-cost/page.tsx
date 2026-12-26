"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { ArrowLeft, DollarSign, ShieldAlert, HeartPulse, ShieldCheck, Info, FileText, ExternalLink, HelpCircle } from "lucide-react"
import { WhyTrustCalculator } from "@/components/ui/WhyTrustCalculator"
import { MEDICARE_2026 } from "@/lib/data/2026"
import { MEDICARE_2027 } from "@/lib/data/2027"
import { RelatedGuides } from "@/components/RelatedTools"

type FilingStatus = "individual" | "joint"
type PlanYear = 2026 | 2027

const buildBrackets = (data: typeof MEDICARE_2026 | typeof MEDICARE_2027) =>
  data.irmmaaBrackets.map((b, index) => ({
    label: index === 0 ? "Standard Bracket" : `Bracket ${index}`,
    maxIndividual: b.maxIndividual,
    maxJoint: b.maxJoint,
    partB: b.partB,
    surcharge: b.surcharge,
    irmaa: b.surcharge > 0,
  }))

const BRACKETS_BY_YEAR = {
  2026: buildBrackets(MEDICARE_2026),
  2027: buildBrackets(MEDICARE_2027),
}

export default function MedicareCostPage() {
  const [selectedYear, setSelectedYear] = useState<PlanYear>(2027)
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("individual")
  const [income, setIncome] = useState<string>("75,000")

  const activeData = selectedYear === 2027 ? MEDICARE_2027 : MEDICARE_2026
  const activeBrackets = BRACKETS_BY_YEAR[selectedYear]
  const taxLookbackYear = selectedYear - 2

  const parsedIncome = useMemo(() => {
    const cleanIncome = income.replace(/,/g, "").trim()
    const inc = Number.parseFloat(cleanIncome)
    if (!Number.isFinite(inc) || inc < 0) return null
    return inc
  }, [income])

  const error = parsedIncome === null ? "Please enter a valid annual income amount." : ""
  const result = useMemo(() => {
    const inc = parsedIncome ?? 0
    const matchedBracket =
      activeBrackets.find((b) =>
        filingStatus === "joint" ? inc <= b.maxJoint : inc <= b.maxIndividual,
      ) || activeBrackets[activeBrackets.length - 1]
    return {
      partB: matchedBracket.partB,
      irmaa: matchedBracket.irmaa,
      incomeValue: inc,
      bracketLabel: matchedBracket.label,
      surcharge: matchedBracket.surcharge,
    }
  }, [parsedIncome, filingStatus, activeBrackets])

  const formatNumber = (num: number) =>
    new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num)

  const formatCurrencyInt = (num: number) =>
    `$${Math.round(num).toLocaleString("en-US")}`

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/[^0-9.]/g, "")
    const parts = rawVal.split(".")

    if (parts.length > 2) return

    if (parts[0]) {
      const formattedInt = Number(parts[0]).toLocaleString("en-US")
      const formattedVal = parts.length > 1 ? `${formattedInt}.${parts[1]}` : formattedInt
      setIncome(formattedVal)
    } else {
      setIncome(rawVal)
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container-site max-w-5xl mx-auto px-4">
        <Link
          href="/calculators"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-amber-600 transition-colors mb-6 group"
        >
          <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" /> Back to Calculators
        </Link>

        <div className="relative bg-[#071530] text-white p-6 sm:p-10 rounded-3xl shadow-md mb-8 overflow-hidden">
          <div className="absolute right-6 bottom-0 top-0 my-auto h-40 w-40 text-white/5 pointer-events-none hidden md:flex items-center justify-center">
            <HeartPulse size={160} strokeWidth={1} />
          </div>

          <div className="relative z-10 max-w-3xl text-left">
            <span className="bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-amber-500/20 inline-block mb-3">
              Official CMS Rates · 2026 &amp; 2027
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-playfair mb-4 leading-tight text-white tracking-tight">
              Medicare Cost &amp; IRMAA Estimator ({selectedYear})
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Estimate your Medicare Part A and Part B premiums instantly based on your tax records. Updated with CMS&apos;s finalized {selectedYear} standard Part B premium (${formatNumber(activeData.partBStandardPremium)}/mo) and IRMAA brackets.
            </p>
          </div>
        </div>

        <WhyTrustCalculator />

        <div className="grid lg:grid-cols-12 gap-8 mb-12 items-start">
          <div className="bg-white border border-slate-200/70 p-6 sm:p-8 rounded-3xl shadow-sm lg:col-span-5 flex flex-col gap-6">
            <h2 className="text-xl font-bold text-[#071530] border-b border-slate-100 pb-4 flex items-center gap-2">
              <DollarSign size={20} className="text-amber-500 bg-amber-500/10 p-0.5 rounded-md" />
              Your {taxLookbackYear} Income
            </h2>

            <fieldset>
              <legend className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select Coverage Year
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
                    {yr} CMS Rates
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Tax Filing Status
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { value: "individual", label: "Single / Individual" },
                    { value: "joint", label: "Married Jointly" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFilingStatus(opt.value)}
                    aria-pressed={filingStatus === opt.value}
                    className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      filingStatus === opt.value
                        ? "border-amber-500 bg-amber-50 text-amber-900"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="income-input" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                Annual Income ({filingStatus === "joint" ? "Joint MAGI" : "Individual MAGI"})
                <span className="group relative cursor-pointer text-slate-400 hover:text-slate-600" tabIndex={0} aria-label="MAGI info">
                  <HelpCircle size={14} />
                  <span role="tooltip" className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-52 bg-slate-900 text-white text-[10px] p-2 rounded shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-focus:opacity-100 transition-opacity font-normal normal-case z-30 leading-normal">
                    Your Modified Adjusted Gross Income (MAGI) found on your federal tax declaration.
                  </span>
                </span>
              </label>

              <div className="relative mt-1 rounded-xl shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 font-medium">
                  $
                </div>
                <input
                  id="income-input"
                  type="text"
                  inputMode="decimal"
                  placeholder="75,000"
                  value={income}
                  onChange={handleInputChange}
                  onFocus={(e) => e.target.select()}
                  className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-9 pr-4 py-3.5 text-base font-semibold text-slate-800 focus:outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 transition-all font-mono"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Medicare premiums for {selectedYear} are based on your federal tax return from 2 years prior ({taxLookbackYear}).
              </p>
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-3.5 text-sm font-semibold flex items-center gap-2">
                <span>⚠️</span> {error}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 h-full">
            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col justify-between h-full min-h-[380px]">
              <div className="space-y-6">
                <div className="text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className={`p-3 rounded-2xl ${result.irmaa ? "bg-amber-50 text-amber-500" : "bg-emerald-50 text-emerald-500"}`}>
                      {result.irmaa ? <ShieldAlert size={32} /> : <ShieldCheck size={32} />}
                    </div>
                    <div className="text-center sm:text-left">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-0.5">
                        {selectedYear} Part B Monthly Premium ({result.bracketLabel})
                      </span>
                      <div className={`text-4xl font-black font-mono tracking-tight ${result.irmaa ? "text-amber-600" : "text-emerald-600"}`}>
                        ${formatNumber(result.partB)}
                      </div>
                    </div>
                  </div>
                </div>

                {result.irmaa ? (
                  <div className="bg-amber-50/50 border border-amber-200/60 rounded-2xl p-4 flex flex-col gap-3">
                    <div className="flex gap-2.5 items-start">
                      <Info size={18} className="text-amber-600 shrink-0 mt-0.5" />
                      <div className="text-left">
                        <p className="font-bold text-amber-800 text-sm">IRMAA Surcharge Included</p>
                        <p className="text-amber-700 text-xs mt-0.5 leading-relaxed">
                          Your income exceeds the standard baseline limit. You are paying an extra <strong className="font-mono">${formatNumber(result.surcharge)}/mo</strong> in structural Part B surcharges.
                        </p>
                      </div>
                    </div>
                    <Link href="/blog/medicare-2027-costs-premiums-guide" className="text-xs font-bold text-[#071530] underline hover:text-amber-700 transition-colors self-start mt-1">
                      Read the full 2027 Medicare Costs &amp; IRMAA guide →
                    </Link>
                  </div>
                ) : (
                  <div className="bg-emerald-50/30 border border-emerald-100 rounded-2xl p-4 flex flex-col gap-3">
                    <div className="flex gap-2.5 items-start">
                      <ShieldCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                      <div className="text-left">
                        <p className="font-bold text-emerald-800 text-sm">Standard Baseline Rate</p>
                        <p className="text-emerald-700 text-xs mt-0.5 leading-relaxed">
                          Your income falls within the standard {selectedYear} bracket with $0 IRMAA surcharge.
                        </p>
                      </div>
                    </div>
                    <Link href="/blog/cola-updates" className="text-xs font-bold text-[#071530] underline hover:text-emerald-700 transition-colors self-start mt-1">
                      See how the 3.6% 2027 COLA affects net Social Security checks →
                    </Link>
                  </div>
                )}

                <div className="border-t border-slate-100 pt-4 space-y-3">
                  {[
                    { label: "Part A (Hospital)", value: "$0 for most people", sub: "Requires 40+ work quarters", isNumeric: false },
                    { label: `${selectedYear} Part B Annual Total`, value: `$${formatNumber(result.partB * 12)}`, sub: "Calculated for 12 months", isNumeric: true },
                    { label: `${selectedYear} Part B Annual Deductible`, value: `$${formatNumber(activeData.partBDeductible)}`, sub: "Annual threshold before Part B coinsurance applies", isNumeric: true },
                    { label: `${selectedYear} Part A Hospital Deductible`, value: formatCurrencyInt(activeData.partADeductible), sub: "Per inpatient benefit period", isNumeric: true },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center bg-slate-50/50 px-4 py-3 rounded-xl border border-slate-100">
                      <div className="text-left">
                        <span className="font-bold text-slate-700 text-xs sm:text-sm block">{item.label}</span>
                        <span className="text-[11px] text-slate-400 block mt-0.5">{item.sub}</span>
                      </div>
                      <span className={`font-black text-[#071530] ${item.isNumeric ? "font-mono text-sm sm:text-base" : "text-xs sm:text-sm"}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/70 p-6 sm:p-8 rounded-3xl shadow-sm mb-12">
          <h2 className="text-xl font-bold text-[#071530] font-playfair mb-5 text-left">
            {selectedYear} IRMAA Part B Premium Brackets Reference Table
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-100">
            <table className="w-full border-collapse text-sm text-left">
              <thead className="bg-[#071530] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5 font-bold">{taxLookbackYear} Individual Income</th>
                  <th className="px-4 py-3.5 font-bold">{taxLookbackYear} Joint Income</th>
                  <th className="px-4 py-3.5 font-bold">{selectedYear} Part B Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
                {activeBrackets.map((b, i) => {
                  const prev = i > 0 ? activeBrackets[i - 1] : null
                  const indLabel =
                    b.maxIndividual === Infinity
                      ? `Above ${formatCurrencyInt(prev!.maxIndividual)}`
                      : i === 0
                        ? `Up to ${formatCurrencyInt(b.maxIndividual)}`
                        : `${formatCurrencyInt(prev!.maxIndividual + 1)} – ${formatCurrencyInt(b.maxIndividual)}`
                  const jointLabel =
                    b.maxJoint === Infinity
                      ? `Above ${formatCurrencyInt(prev!.maxJoint)}`
                      : i === 0
                        ? `Up to ${formatCurrencyInt(b.maxJoint)}`
                        : `${formatCurrencyInt(prev!.maxJoint + 1)} – ${formatCurrencyInt(b.maxJoint)}`
                  return (
                    <tr key={i} className={`hover:bg-slate-50/50 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-slate-50/20"}`}>
                      <td className="px-4 py-3.5 font-mono text-xs sm:text-sm">{indLabel}</td>
                      <td className="px-4 py-3.5 font-mono text-xs sm:text-sm">{jointLabel}</td>
                      <td className="px-4 py-3.5 flex items-center gap-2">
                        <span className={`font-bold font-mono ${b.irmaa ? "text-amber-600" : "text-emerald-600"}`}>
                          ${formatNumber(b.partB)}
                        </span>
                        {b.irmaa && (
                          <span className="text-[9px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full font-extrabold tracking-wide border border-amber-200/50">
                            IRMAA
                          </span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <article className="prose prose-slate max-w-none bg-white border border-slate-200/60 p-6 sm:p-10 rounded-3xl shadow-sm text-left">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="text-amber-500" size={24} />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Formula &amp; Logic Explained</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#071530] mb-5">
            How Does the Medicare Cost Estimator Work?
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
            Planning your healthcare budget during retirement requires precision. Our <strong>Medicare Cost Estimator</strong> uses the official parameters established by the Centers for Medicare &amp; Medicaid Services (CMS) for both 2026 and 2027 to calculate your monthly Part B premiums and determine if you are subject to high-income surcharges.
          </p>

          <h3 className="text-xl font-bold text-[#071530] mb-3">The Formula Behind Medicare Part B Surcharges (IRMAA)</h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
            Medicare Part B premiums are calculated using a step-function model based on your <strong>Modified Adjusted Gross Income (MAGI)</strong> from two tax years prior. For {selectedYear}, Medicare analyzes your {taxLookbackYear} tax return.
          </p>

          <div className="bg-[#071530]/5 text-[#071530] font-mono p-4 rounded-xl border border-[#071530]/10 text-xs sm:text-sm mb-6 overflow-x-auto">
            {selectedYear} Total Part B Premium = Base Rate (${formatNumber(activeData.partBStandardPremium)}) + IRMAA Surcharge Component
          </div>

          <h3 className="text-xl font-bold text-[#071530] mb-3">Why Does Medicare Look Back 2 Years?</h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
            By federal law, the Social Security Administration (SSA) retrieves verified tax data directly from the IRS. Because returns for any given year are filed the following spring, {selectedYear} premiums rely on {taxLookbackYear} IRS returns.
          </p>

          <div className="bg-amber-50/40 border border-amber-200 text-amber-900 p-4 rounded-xl text-xs sm:text-sm leading-relaxed font-medium mb-6">
            💡 <strong>Retirement Planning Tip:</strong> If your income dropped recently due to a qualifying &quot;Life-Changing Event&quot; (such as retirement, marriage, divorce, or loss of income), you can file <strong>Form SSA-44</strong> to request an IRMAA recalculation based on your more recent income.
          </div>

          <section aria-labelledby="medicare-cost-faq" className="mb-6">
            <h3 id="medicare-cost-faq" className="text-xl font-bold text-[#071530] mb-3">Frequently Asked Questions</h3>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900">Why does Medicare use my tax return from two years ago?</h4>
                <p>SSA uses your most recent verified federal tax return from the IRS, which is generally from two years prior (2024 for 2026 premiums, and 2025 for 2027 premiums).</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Can I lower my IRMAA surcharge if I retired?</h4>
                <p>Yes. If you experienced a qualifying life-changing event such as retirement, marriage, divorce, or loss of income, you can file Form SSA-44 to ask SSA to recalculate your Part B and Part D premiums.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Does everyone pay $0 for Medicare Part A?</h4>
                <p>Most people pay $0 for Part A if they or their spouse paid Medicare payroll taxes for at least 40 quarters (about 10 years). Those with fewer quarters may pay a monthly Part A premium.</p>
              </div>
            </div>
          </section>

          <p className="text-[11px] text-slate-400 mt-6 pt-4 border-t border-slate-100 flex items-center gap-1">
            Source: <a href={activeData.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-600 inline-flex items-center gap-0.5">CMS {selectedYear} Medicare Premiums &amp; Deductibles Fact Sheet <ExternalLink size={10} /></a>
          </p>
        </article>

        <RelatedGuides
          guides={[
            {
              href: "/blog/medicare-2027-costs-premiums-guide",
              label: "2027 Medicare premiums, IRMAA, and deductibles",
            },
            {
              href: "/blog/is-medicare-only-over-65",
              label: "Who can qualify for Medicare before age 65",
            },
          ]}
        />
      </div>
    </div>
  )
}