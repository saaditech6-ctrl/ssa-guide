import Link from "next/link"
import TaxCalculatorTool from "./TaxCalculatorTool"
import {
  SOCIAL_SECURITY_TAX_DATA,
  SOCIAL_SECURITY_TAX_EXAMPLES,
} from "@/lib/data/social-security-tax"
import {
  calculateTaxableSocialSecurity,
} from "@/lib/social-security-tax"

const thresholds = SOCIAL_SECURITY_TAX_DATA[2026]
const examples = SOCIAL_SECURITY_TAX_EXAMPLES.map((example) => ({
  ...example,
  result: calculateTaxableSocialSecurity(
    example.annualBenefits,
    example.adjustedGrossIncomeAndTaxExemptInterest,
    example.filingStatus,
    example.taxYear,
  ),
}))

const formatMoney = (value: number) =>
  `$${Math.round(value).toLocaleString("en-US")}`

export default function TaxCalculatorPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 text-left">
      <header className="mb-8 rounded-b-3xl bg-[#071530] p-6 text-white shadow-md sm:p-10">
        <div className="mx-auto max-w-5xl px-4">
          <h1 className="mb-3 font-playfair text-3xl font-extrabold tracking-tight sm:text-4xl">
            Social Security Tax Calculator 2026–2027
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Estimate how much of your Social Security benefits may be taxable
            in 2026 or 2027. Enter your benefits, income, and filing status.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="underline underline-offset-2 hover:text-amber-700">Home</Link></li>
            <li aria-hidden="true">&gt;</li>
            <li><Link href="/calculators" className="underline underline-offset-2 hover:text-amber-700">Calculators</Link></li>
            <li aria-hidden="true">&gt;</li>
            <li aria-current="page" className="font-semibold text-[#071530]">Tax Calculator</li>
          </ol>
        </nav>

        <TaxCalculatorTool />

        <section
          aria-labelledby="tax-calculator-next-steps"
          className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6"
        >
          <h2 id="tax-calculator-next-steps" className="font-playfair text-xl font-bold text-[#071530]">
            Next steps
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Use this estimate as a starting point, then review the IRS worksheet
            and your full tax situation. These resources explain the rules and
            help you plan your retirement income.
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm font-semibold text-[#0b7357] sm:flex-row sm:flex-wrap sm:gap-5">
            <li><Link className="underline underline-offset-2" href="/guides/benefit-taxes">Social Security benefit taxes guide</Link></li>
            <li><Link className="underline underline-offset-2" href="/blog/how-to-calculate-taxable-social-security-provisional-income">How to calculate taxable benefits and provisional income</Link></li>
            <li><Link className="underline underline-offset-2" href="/calculators/benefits-estimator">Social Security benefits estimator</Link></li>
          </ul>
        </section>

        <article className="mt-10 rounded-3xl border border-slate-200/60 bg-white p-6 shadow-sm sm:p-10">
          <section className="mb-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-[#071530]">
              How much of Social Security is taxable?
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              <strong>Up to 85% of your Social Security benefits may be included
              in federal taxable income, depending on your provisional income
              and filing status.</strong> That percentage is the share of your
              benefits that may be taxable, not the tax rate applied to your
              whole benefit. Some people owe no federal income tax on benefits;
              others may include up to 50% or 85% of benefits in taxable income.
              State tax rules can differ, and this calculator estimates the
              taxable share rather than your final tax bill.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-[#071530]">
              How to calculate taxable Social Security
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              <strong>To calculate taxable Social Security, add your adjusted
              gross income (excluding Social Security), tax-exempt interest,
              and half of your annual benefits.</strong> This total is compared
              with the base and upper thresholds for your filing status. Under
              the simplified calculator method, no benefits are taxable below
              the base threshold; above it, the taxable amount rises under the
              IRS worksheet rules and is capped at 85% of benefits. Enter gross
              annual benefits from Form SSA-1099 box 5 and include the other
              taxable income and tax-exempt interest requested by the form.
              Special cases, such as a prior-year lump-sum payment or certain
              income exclusions, can require the full IRS worksheet instead.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-[#071530]">
              What is provisional income?
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              <strong>Provisional income is the IRS measure used to check
              whether some Social Security benefits may be taxable; it is
              commonly called combined income.</strong> For this estimate, it
              is your adjusted gross income excluding benefits, plus
              tax-exempt interest, plus 50% of Social Security benefits. Include
              pensions, wages, taxable interest, dividends, and other taxable
              income in AGI as appropriate. Municipal-bond interest is added
              back even though it is generally tax-exempt. The amount itself is
              not a tax bill; it helps determine what portion of benefits goes
              into taxable income.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-[#071530]">
              Is Social Security taxed for single filers vs married?
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              <strong>For the 2026 tax-year figures, the base and upper
              thresholds are $25,000 and $34,000 for single filers, compared
              with $32,000 and $44,000 for married couples filing jointly.</strong>{" "}
              The same tier rates apply: 0% below the base, up to 50% in the
              middle tier, and up to 85% above the upper threshold. Joint filers
              combine both spouses&apos; income and benefits, even when only
              one spouse receives benefits. The calculator does not handle
              married filing separately; that filing status has different
              special rules. The 2027 figures shown in the tool are provisional
              pending the IRS Publication 915 for 2027 returns.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#071530] text-white">
                    <th className="p-3">Filing status</th>
                    <th className="p-3">Below base</th>
                    <th className="p-3">Middle tier</th>
                    <th className="p-3">Above upper threshold</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <th scope="row" className="p-3 font-semibold text-slate-800">Single</th>
                    <td className="p-3 text-slate-600">Below {formatMoney(thresholds.single.lower)}</td>
                    <td className="p-3 text-slate-600">{formatMoney(thresholds.single.lower)}–{formatMoney(thresholds.single.upper)}: up to 50%</td>
                    <td className="p-3 text-slate-600">Above {formatMoney(thresholds.single.upper)}: up to 85%</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <th scope="row" className="p-3 font-semibold text-slate-800">Married filing jointly</th>
                    <td className="p-3 text-slate-600">Below {formatMoney(thresholds.marriedJoint.lower)}</td>
                    <td className="p-3 text-slate-600">{formatMoney(thresholds.marriedJoint.lower)}–{formatMoney(thresholds.marriedJoint.upper)}: up to 50%</td>
                    <td className="p-3 text-slate-600">Above {formatMoney(thresholds.marriedJoint.upper)}: up to 85%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-[#071530]">
              Worked Social Security tax examples
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-slate-700">
              The single-filer example uses the inputs and result in
              Publication 915 (2026), page 8, Example 1. The joint-filer
              example is illustrative. Both results are calculated by the
              same function used by the calculator.
            </p>
            <ul className="space-y-3">
              {examples.map((example) => (
                <li key={example.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                  <strong className="text-[#071530]">{example.label}:</strong>{" "}
                  With {formatMoney(example.annualBenefits)} in benefits and{" "}
                  {formatMoney(example.adjustedGrossIncomeAndTaxExemptInterest)} in other income,
                  provisional income is {formatMoney(example.result.combinedIncome)} and taxable
                  benefits are {formatMoney(example.result.taxableBenefits)}.
                  <span className="block text-xs text-slate-500">{example.citation}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 font-playfair text-2xl font-bold text-[#071530]">
              What this estimate includes and excludes
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              This tool estimates only the taxable portion of benefits. It does
              not calculate your full federal tax, marginal tax rate, state
              taxes, deductions, credits, or the effect of every household
              circumstance. It supports single or head-of-household and
              married-filing-jointly statuses, but not married-filing-separately
              cases. The IRS worksheet may also differ for lump-sum payments,
              certain exclusions, repayments, or other special circumstances.
              Use your tax documents and the official IRS worksheet when
              preparing a return; consult a qualified tax professional for
              advice specific to your situation.
            </p>
          </section>

          <p className="text-xs font-semibold text-slate-500">Last reviewed: December 10, 2026</p>
          <h2 className="mt-4 text-sm font-bold text-[#071530]">Sources</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
            <li>
              <a href="https://www.irs.gov/publications/p915" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-600">
                IRS Publication 915: Social Security and Equivalent Railroad Retirement Benefits
              </a>
            </li>
            <li>
              <a href="https://www.irs.gov/taxtopics/tc423" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-600">
                IRS Topic No. 423: Social Security and Equivalent Railroad Retirement Benefits
              </a>
            </li>
          </ul>
        </article>
      </main>
    </div>
  )
}
