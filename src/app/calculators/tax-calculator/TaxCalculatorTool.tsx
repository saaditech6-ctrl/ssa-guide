"use client"

import { useState } from "react"
import {
  Calculator,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
} from "lucide-react"
import {
  SOCIAL_SECURITY_TAX_DATA,
  type SocialSecurityTaxYear,
} from "@/lib/data/social-security-tax"
import {
  calculateTaxableSocialSecurity,
  type TaxFilingStatus,
} from "@/lib/social-security-tax"

const formatMoney = (value: number) =>
  `$${Math.round(value).toLocaleString("en-US")}`

export default function TaxCalculatorTool() {
  const [taxYear, setTaxYear] = useState<SocialSecurityTaxYear>(2026)
  const [filingStatus, setFilingStatus] = useState<TaxFilingStatus>("single")
  const [ssBenefits, setSsBenefits] = useState("")
  const [otherIncome, setOtherIncome] = useState("")
  const [result, setResult] = useState<ReturnType<
    typeof calculateTaxableSocialSecurity
  > | null>(null)

  const parameters = SOCIAL_SECURITY_TAX_DATA[taxYear]

  const calculateTaxes = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setResult(
      calculateTaxableSocialSecurity(
        Number(ssBenefits),
        Number(otherIncome),
        filingStatus,
        taxYear,
      ),
    )
  }

  const resetForm = () => {
    setSsBenefits("")
    setOtherIncome("")
    setResult(null)
  }

  return (
    <section aria-labelledby="calculator-tool-heading" className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
      <div className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm sm:p-8 md:col-span-5">
        <h2 id="calculator-tool-heading" className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-3 font-playfair text-lg font-bold text-[#071530]">
          <Calculator size={18} className="text-amber-500" /> Tax details
        </h2>
        <form onSubmit={calculateTaxes} className="space-y-5">
          <div>
            <label htmlFor="tax-year" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Tax year
            </label>
            <select
              id="tax-year"
              value={taxYear}
              onChange={(event) => setTaxYear(event.target.value === "2027" ? 2027 : 2026)}
              className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-700 outline-none transition-all focus:border-amber-500 focus:bg-white"
            >
              <option value={2026}>2026</option>
              <option value={2027}>2027</option>
            </select>
            {parameters.status === "provisional" && (
              <p className="mt-2 text-xs leading-relaxed text-amber-800">
                2027 thresholds are provisional. The IRS has not published
                Publication 915 for 2027 returns; confirm these figures before
                filing.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="filing-status" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Filing status
            </label>
            <select
              id="filing-status"
              value={filingStatus}
              onChange={(event) => setFilingStatus(event.target.value === "marriedJoint" ? "marriedJoint" : "single")}
              className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-700 outline-none transition-all focus:border-amber-500 focus:bg-white"
            >
              <option value="single">Single / Head of Household</option>
              <option value="marriedJoint">Married Filing Jointly</option>
            </select>
          </div>

          <div>
            <label htmlFor="annual-benefits" className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Annual Social Security benefits ($)
            </label>
            <p className="mb-2 text-[11px] leading-tight text-slate-400">
              Use net benefits from Form SSA-1099, box 5.
            </p>
            <input
              id="annual-benefits"
              type="number"
              required
              min="0"
              step="0.01"
              inputMode="decimal"
              value={ssBenefits}
              onChange={(event) => setSsBenefits(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none transition-all focus:border-amber-500 focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="other-income" className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Other taxable income + tax-exempt interest ($)
            </label>
            <p className="mb-2 text-[11px] leading-tight text-slate-400">
              Enter income excluding Social Security, plus tax-exempt interest.
            </p>
            <input
              id="other-income"
              type="number"
              required
              min="0"
              step="0.01"
              inputMode="decimal"
              value={otherIncome}
              onChange={(event) => setOtherIncome(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none transition-all focus:border-amber-500 focus:bg-white"
            />
          </div>

          <button type="submit" className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#071530] py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-950">
            <Calculator size={16} /> Calculate taxable benefits
          </button>
        </form>
      </div>

      <div className="space-y-6 md:col-span-7" aria-live="polite">
        {!result ? (
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white p-12 text-center text-sm text-slate-400">
            <Calculator size={40} className="mb-3 text-slate-300" />
            <p className="max-w-xs font-medium">
              Enter your financial details to estimate the taxable portion of
              your benefits.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                    Provisional income
                  </span>
                  <span className="text-[11px] italic text-slate-400">
                    AGI + tax-exempt interest + 50% of benefits
                  </span>
                </div>
                <span className="text-xl font-extrabold text-slate-800">{formatMoney(result.combinedIncome)}</span>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50/50 py-6 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Estimated taxable benefits
                </p>
                <p className="mt-2 text-4xl font-extrabold tracking-tight text-[#071530] sm:text-5xl">
                  {formatMoney(result.taxableBenefits)}
                </p>
                <span className="mt-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-[#071530]">
                  {result.taxablePercentage.toFixed(1)}% of benefits
                </span>
              </div>

              {result.taxableBenefits === 0 ? (
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-xs font-medium leading-relaxed text-emerald-900 sm:text-sm">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                  <p>Your provisional income is at or below the IRS base threshold for this filing status.</p>
                </div>
              ) : (
                <div className="flex items-start gap-3 rounded-2xl border border-rose-100 bg-rose-50 p-4 text-xs font-medium leading-relaxed text-rose-900 sm:text-sm">
                  <ShieldAlert size={18} className="mt-0.5 shrink-0 text-rose-600" />
                  <p>
                    This is not your tax rate or tax bill. It is the estimated
                    amount of benefits included in taxable income and taxed
                    under your applicable income-tax rules.
                  </p>
                </div>
              )}

              <button type="button" onClick={resetForm} className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-slate-200 py-2.5 text-xs font-bold text-slate-500 transition-all hover:border-slate-800 hover:bg-slate-50 hover:text-slate-800">
                <RotateCcw size={13} /> Reset calculator
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
