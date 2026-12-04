"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Calculator,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  RotateCcw,
  Landmark,
  HelpCircle,
  FileText,
} from "lucide-react"
import { WhyTrustCalculator } from "@/components/ui/WhyTrustCalculator"
import { RelatedGuides } from "@/components/RelatedTools"
import { IRS_SOCIAL_SECURITY_TAX_THRESHOLDS, SOCIAL_SECURITY_TAX_EXAMPLES } from "@/lib/data/social-security-tax"
import { calculateTaxableSocialSecurity, type TaxFilingStatus } from "@/lib/social-security-tax"

const COMBINED_INCOME_BENEFIT_PERCENT = Math.round(
  IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.combinedIncomeBenefitRate * 100,
)

export default function TaxCalculatorPage() {
  // Input States
  const [filingStatus, setFilingStatus] = useState<TaxFilingStatus>("single")
  const [ssBenefits, setSsBenefits] = useState("")
  const [otherIncome, setOtherIncome] = useState("") // Includes AGI (without SS) + Tax-Exempt Interest

  // Calculation Results
  const [isCalculated, setIsCalculated] = useState(false)
  const [combinedIncome, setCombinedIncome] = useState(0)
  const [taxableAmount, setTaxableAmount] = useState(0)
  const [taxablePercentage, setTaxablePercentage] = useState(0)

  const taxExamples = SOCIAL_SECURITY_TAX_EXAMPLES.map((example) => ({
    ...example,
    result: calculateTaxableSocialSecurity(
      example.annualBenefits,
      example.adjustedGrossIncomeAndTaxExemptInterest,
      example.filingStatus,
    ),
  }))

  const calculateTaxes = (e: React.FormEvent) => {
    e.preventDefault()

    const benefits = parseFloat(ssBenefits) || 0
    const other = parseFloat(otherIncome) || 0
    const result = calculateTaxableSocialSecurity(benefits, other, filingStatus)
    setCombinedIncome(result.combinedIncome)
    setTaxableAmount(result.taxableBenefits)
    setTaxablePercentage(result.taxablePercentage)
    setIsCalculated(true)
  }

  const resetForm = () => {
    setSsBenefits("")
    setOtherIncome("")
    setIsCalculated(false)
    setTaxableAmount(0)
    setTaxablePercentage(0)
  }

  // Custom Chevron Dropdown SVG Data URL
  const dropdownArrowStyle = {
    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23475569' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 1rem center",
    backgroundSize: "1em",
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12 text-left">
      {/* Page Header */}
      <div className="relative bg-[#071530] text-white p-6 sm:p-10 rounded-b-3xl shadow-md mb-8 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold font-playfair mb-3 tracking-tight">
            Social Security Tax Calculator
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Find out if your Social Security benefits are subject to federal income tax based on the official IRS thresholds.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="underline underline-offset-2 hover:text-amber-700">Home</Link></li>
            <li aria-hidden="true">&gt;</li>
            <li><Link href="/calculators" className="underline underline-offset-2 hover:text-amber-700">Calculators</Link></li>
            <li aria-hidden="true">&gt;</li>
            <li aria-current="page" className="font-semibold text-[#071530]">Tax Calculator</li>
          </ol>
        </nav>

        {/* Trust Signals Block */}
        <WhyTrustCalculator />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mt-8">
          {/* Input Form Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/70 shadow-sm md:col-span-5">
            <h2 className="text-lg font-bold font-playfair text-[#071530] mb-5 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Calculator size={18} className="text-amber-500" /> Tax Details
            </h2>

            <form onSubmit={calculateTaxes} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Filing Status
                </label>
                <select
                  value={filingStatus}
                  onChange={(e) =>
                    setFilingStatus(
                      e.target.value === "marriedJoint" ? "marriedJoint" : "single",
                    )
                  }
                  style={dropdownArrowStyle}
                  className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-amber-500 focus:bg-white transition-all appearance-none cursor-pointer"
                >
                  <option value="single">Single / Head of Household</option>
                  <option value="marriedJoint">Married Filing Jointly</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Annual Social Security Benefits ($)
                </label>
                <p className="text-[11px] text-slate-400 mb-2 leading-tight">
                  Your total gross benefits from Form SSA-1099.
                </p>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">
                    $
                  </span>
                  <input
                    type="number"
                    required
                    min="0"
                    placeholder={SOCIAL_SECURITY_TAX_EXAMPLES[0].annualBenefits.toLocaleString("en-US")}
                    value={ssBenefits}
                    onChange={(e) => setSsBenefits(e.target.value)}
                    className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none focus:border-amber-500 focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  AGI Excluding Benefits + Tax-Exempt Interest ($)
                </label>
                <p className="text-[11px] text-slate-400 mb-2 leading-tight">
                  Enter AGI without Social Security plus any tax-exempt interest.
                </p>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">
                    $
                  </span>
                  <input
                    type="number"
                    required
                    min="0"
                    placeholder={SOCIAL_SECURITY_TAX_EXAMPLES[0].adjustedGrossIncomeAndTaxExemptInterest.toLocaleString("en-US")}
                    value={otherIncome}
                    onChange={(e) => setOtherIncome(e.target.value)}
                    className="w-full pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none focus:border-amber-500 focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#071530] text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-950 transition-all cursor-pointer shadow-sm mt-2"
              >
                <Calculator size={16} /> Calculate Taxability
              </button>
            </form>
          </div>

          {/* Results Output Panel */}
          <div className="md:col-span-7 space-y-6">
            {!isCalculated ? (
              <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-12 text-center text-slate-400 text-sm flex flex-col items-center justify-center min-h-[350px]">
                <HelpCircle size={40} className="text-slate-300 mb-3" />
                <p className="font-medium max-w-xs">
                  Enter your financial details to check your federal tax exposure.
                </p>
              </div>
            ) : (
              <>
                {/* Numeric Results Display */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6 animate-in fade-in duration-300">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Your Combined Income
                      </span>
                      <span className="text-[11px] text-slate-400 italic">
                        (AGI + Tax-Exempt Interest + {COMBINED_INCOME_BENEFIT_PERCENT}% of SS)
                      </span>
                    </div>
                    <span className="text-xl font-extrabold text-slate-800">
                      ${combinedIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>

                  <div className="text-center py-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Taxable Social Security Amount
                    </p>
                    <p className="text-4xl sm:text-5xl font-extrabold text-[#071530] mt-2 tracking-tight">
                      ${Math.round(taxableAmount).toLocaleString()}
                    </p>
                    <div className="inline-block bg-amber-100 text-[#071530] px-3 py-1 rounded-full text-xs font-bold mt-3">
                      {taxablePercentage.toFixed(0)}% of benefits subject to tax
                    </div>
                  </div>

                  {/* Dynamic Status Alert */}
                  {taxableAmount === 0 ? (
                    <div className="flex items-start gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-900 text-xs sm:text-sm font-medium leading-relaxed">
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block font-bold mb-0.5 text-emerald-950">
                          Good news! Your benefits are {Math.max(0, 100 - Math.round(taxablePercentage))}% tax-free.
                        </strong>
                        Your combined income falls below the IRS minimum threshold for federal tax exposure.
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3 p-4 bg-rose-50 rounded-2xl border border-rose-100 text-rose-900 text-xs sm:text-sm font-medium leading-relaxed">
                      <ShieldAlert size={18} className="text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block font-bold mb-0.5 text-rose-950">
                          Tax Exposure Warning
                        </strong>
                        This does not mean you pay a {taxablePercentage.toFixed(0)}% tax rate. It means{" "}
                        <strong>${Math.round(taxableAmount).toLocaleString()}</strong> is added to your taxable income block to be taxed at your ordinary income tax bracket.
                      </div>
                    </div>
                  )}

                  <button
                    onClick={resetForm}
                    className="w-full py-2.5 border-2 border-slate-200 text-slate-500 rounded-xl text-xs font-bold hover:border-slate-800 hover:text-slate-800 hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw size={13} /> Reset Calculator
                  </button>
                </div>

                {/* Call-to-Action for Tax Minimization */}
                {taxableAmount > 0 && (
                  <div className="bg-gradient-to-br from-[#071530] to-blue-950 text-white p-6 rounded-3xl shadow-md border border-blue-900 space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-300">
                    <div className="space-y-1.5">
                      <span className="inline-block text-[10px] bg-amber-500 text-[#071530] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        Action Plan
                      </span>
                      <h3 className="text-base font-bold">
                        How to Minimize This Tax Burden Legally?
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Since a portion of your benefits is taxable, strategizing around Required Minimum Distributions (RMDs), shifting assets, or prioritizing tax-free Roth income can structurally protect your retirement paychecks.
                      </p>
                    </div>

                    <Link
                      href="/guides/benefit-taxes"
                      className="inline-flex items-center gap-1.5 bg-white text-[#071530] text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-slate-100 transition-colors group"
                    >
                      Read Our 5-Step Avoid Taxes Guide
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <article className="mt-16 rounded-3xl border border-slate-200/60 bg-white p-6 shadow-sm sm:p-10">
          <header className="mb-6">
            <h2 className="mb-4 font-playfair text-2xl font-bold text-[#071530] sm:text-3xl">Provisional income calculator for Social Security benefits</h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Use this Social Security tax calculator—also a taxable Social Security benefits calculator—to estimate what portion of annual retirement benefits may be included in federal taxable income. Enter gross benefits from your SSA-1099, choose a filing status, and enter adjusted gross income excluding Social Security plus tax-exempt interest. The result is a taxable-benefit estimate, not the amount of tax you will owe.
            </p>
          </header>
          <section className="mb-7">
            <h3 className="mb-3 flex items-center gap-2 font-playfair text-xl font-bold text-[#071530]"><FileText size={18} className="text-amber-500" />How the IRS combined-income method works</h3>
            <p className="mb-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              The IRS also calls combined income provisional income. The calculator uses this formula: adjusted gross income (AGI) + tax-exempt interest + {COMBINED_INCOME_BENEFIT_PERCENT}% of Social Security benefits. It compares that total with the thresholds for your filing status. Below the first threshold, none of the benefits are taxable under this formula; above it, a portion may be taxable, and above the second threshold, a larger share may be included.
            </p>
            <div className="rounded-xl border-l-4 border-[#071530] bg-slate-50 p-4 font-mono text-xs font-bold leading-relaxed text-slate-800 sm:text-sm">
              Combined income = AGI + tax-exempt interest + {COMBINED_INCOME_BENEFIT_PERCENT}% of Social Security benefits
            </div>
          </section>
          <section className="mb-7">
            <h3 className="mb-3 flex items-center gap-2 font-playfair text-xl font-bold text-[#071530]"><Landmark size={18} className="text-amber-500" />IRS combined-income thresholds</h3>
            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full border-collapse text-left text-sm">
                <thead><tr className="bg-[#071530] text-white"><th className="p-3">Filing status</th><th className="p-3">Combined income</th><th className="p-3">Benefit portion that may be taxable</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { label: "Single", thresholds: IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.single },
                    { label: "Married filing jointly", thresholds: IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.marriedJoint },
                  ].flatMap(({ label, thresholds }) => [
                    { label, range: `Below $${thresholds.lower.toLocaleString()}`, portion: `${Math.round(thresholds.belowThresholdRate * 100)}% of benefits` },
                    { label, range: `$${thresholds.lower.toLocaleString()} to $${thresholds.upper.toLocaleString()}`, portion: `Up to ${Math.round(thresholds.firstTierRate * 100)}% of benefits` },
                    { label, range: `Above $${thresholds.upper.toLocaleString()}`, portion: `Up to ${Math.round(thresholds.maximumTaxableRate * 100)}% of benefits` },
                  ]).map((row, index) => (
                    <tr key={`${row.label}-${index}`} className={index % 2 === 1 ? "bg-slate-50/50" : ""}>
                      <td className="p-3 font-semibold text-slate-800">{row.label}</td>
                      <td className="p-3 text-slate-600">{row.range}</td>
                      <td className="p-3 text-slate-600">{row.portion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="mb-7">
            <h3 className="mb-3 font-playfair text-xl font-bold text-[#071530]">Two illustrative examples computed by the calculator</h3>
            <p className="mb-4 text-sm leading-relaxed text-slate-600">
              These sample inputs are illustrative, not typical household records. Each result below is produced by the same calculation function that runs when you submit the form. The combined-income figure is used to estimate taxable benefits; it is not itself a tax bill.
            </p>
            <ul className="space-y-3">
              {taxExamples.map((example) => (
                <li key={example.filingStatus} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                  <strong className="text-[#071530]">{example.filingStatus === "single" ? "Single filer" : "Married filing jointly"}:</strong>{" "}
                  ${example.annualBenefits.toLocaleString()} in annual benefits and ${example.adjustedGrossIncomeAndTaxExemptInterest.toLocaleString()} of AGI plus tax-exempt interest produce combined income of ${example.result.combinedIncome.toLocaleString()}. The calculator estimates ${Math.round(example.result.taxableBenefits).toLocaleString()} of benefits included in taxable income ({example.result.taxablePercentage.toFixed(1)}%).
                </li>
              ))}
            </ul>
          </section>
          <section className="mb-7">
            <h3 className="mb-3 font-playfair text-xl font-bold text-[#071530]">Assumptions and limits</h3>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              This tool estimates the taxable portion of benefits only. It does not calculate your full federal tax, marginal tax rate, state tax, deductions, credits, or the tax consequences of other household circumstances. The form supports single or head-of-household and married-filing-jointly statuses; it does not model married-filing-separately cases or every special IRS rule. The upper tier means a portion of benefits can be included in taxable income; it does not mean that portion is taxed at the same percentage. Use accurate annual figures, compare the result with IRS instructions, and seek qualified advice for a filing decision. This page is the interactive tool; the <Link href="/guides/benefit-taxes" className="font-semibold text-[#0b7357] underline underline-offset-2">Social Security benefit taxes guide</Link> is the separate explainer with broader planning context.
            </p>
          </section>
          <section className="mb-7">
            <h3 className="mb-3 font-playfair text-xl font-bold text-[#071530]">Frequently asked questions</h3>
            <div className="space-y-4 text-sm leading-relaxed text-slate-600">
              <div><h4 className="font-bold text-slate-900">Is this a provisional income calculator?</h4><p>Yes. It calculates combined income, also called provisional income, and estimates the taxable share of Social Security benefits under the IRS method.</p></div>
              <div><h4 className="font-bold text-slate-900">What amounts should I enter?</h4><p>Use annual gross benefits and AGI excluding those benefits, then add tax-exempt interest to the second input. Do not enter only your wages if your AGI includes other taxable income.</p></div>
              <div><h4 className="font-bold text-slate-900">Does an “up to” percentage mean that is my tax rate?</h4><p>No. It describes the maximum share of benefits that may be included in taxable income. Your tax bill depends on your full return and applicable tax rates.</p></div>
              <div><h4 className="font-bold text-slate-900">Does this calculate how much tax I owe?</h4><p>No. It estimates the taxable amount of benefits, not your final federal or state tax. Use the IRS instructions and your full tax information when preparing a return.</p></div>
            </div>
          </section>
          <p className="text-xs font-semibold text-slate-500">Last reviewed: December 2026</p>
          <h3 className="mt-3 text-sm font-bold text-[#071530]">Sources</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
            <li><a href={IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-600">IRS Publication 915: Social Security and Equivalent Railroad Retirement Benefits</a></li>
          </ul>
        </article>
        <RelatedGuides
          guides={[
            {
              href: "/blog/how-to-calculate-taxable-social-security-provisional-income",
              label: "How taxable Social Security benefits are calculated",
            },
            {
              href: "/blog/social-security-self-employment-tax-guide-2026",
              label: "Social Security taxes for self-employed workers",
            },
          ]}
        />
      </div>
    </div>
  )
}