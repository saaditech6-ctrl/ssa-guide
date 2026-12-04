import type { Metadata } from "next"
import Link from "next/link"
import { RelatedGuides } from "@/components/RelatedTools"
import { BENEFITS_ESTIMATOR_FAQ, calculateBenefitEstimate } from "@/lib/benefits-estimator"
import {
  BENEFITS_ESTIMATOR_EXAMPLE,
  BENEFITS_ESTIMATOR_SUPPORTED_BIRTH_YEARS,
} from "@/lib/data/calculator-examples"
import { createQuickEarningsRecord } from "@/lib/ssa/aime"
import BenefitsEstimator from "./BenefitsEstimator"

export const metadata: Metadata = {
  title: "Social Security Benefits Estimator",
  description:
    "Estimate benefits from birth year and earnings, use quick mode for an illustration, and compare claiming ages.",
  alternates: {
    canonical: "/calculators/benefits-estimator",
  },
}

const exampleEarnings = createQuickEarningsRecord(
  BENEFITS_ESTIMATOR_EXAMPLE.birthYear,
  BENEFITS_ESTIMATOR_EXAMPLE.averageAnnualEarnings,
  BENEFITS_ESTIMATOR_EXAMPLE.yearsWorked,
)
const exampleEstimate = calculateBenefitEstimate(
  BENEFITS_ESTIMATOR_EXAMPLE.birthYear,
  exampleEarnings,
)
const formatMoney = (amount: number) =>
  `$${amount.toLocaleString("en-US", { maximumFractionDigits: 1 })}`

export default function BenefitsEstimatorPage() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="container-site mx-auto max-w-5xl px-4 pt-6 text-sm text-slate-600">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="underline underline-offset-2 hover:text-amber-700">Home</Link></li>
          <li aria-hidden="true">&gt;</li>
          <li><Link href="/calculators" className="underline underline-offset-2 hover:text-amber-700">Calculators</Link></li>
          <li aria-hidden="true">&gt;</li>
          <li aria-current="page" className="font-semibold text-[#071530]">Benefits Estimator</li>
        </ol>
      </nav>
      <BenefitsEstimator />
      <div className="container-site mx-auto max-w-5xl px-4 pb-12">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-700">How to use this estimate</p>
          <h2 className="mb-4 font-playfair text-2xl font-bold text-[#071530]">What the Social Security Benefits Estimator calculates</h2>
          <p className="mb-4 text-sm leading-relaxed text-slate-700">
            This tool turns an earnings scenario into an estimated monthly retirement benefit at age 62, your full retirement age, and age 70. It indexes covered earnings, calculates average indexed monthly earnings (AIME), applies the primary insurance amount (PIA) formula for the year you turn 62, and then applies the claiming-age adjustment. It is an educational estimate, not an official Social Security determination.
          </p>
          <p className="mb-4 text-sm leading-relaxed text-slate-700">
            Birth years supported by the current estimator range from {BENEFITS_ESTIMATOR_SUPPORTED_BIRTH_YEARS.minimum} through {BENEFITS_ESTIMATOR_SUPPORTED_BIRTH_YEARS.maximum}. In quick mode, enter an average annual amount and a number of years worked. The tool repeats that amount for consecutive years ending in the year you turn 60; it ignores earnings after age 60. Detailed mode instead accepts separate covered-earnings amounts by year. Check your Social Security statement before entering figures, and use covered wages rather than investment income.
          </p>
          <p className="mb-4 text-sm leading-relaxed text-slate-700">
            For AIME, the calculation caps each year&apos;s covered earnings at that year&apos;s taxable maximum. Earnings before age 60 are adjusted using the ratio of the national average wage index in the year you turn 60 to the index in each earnings year. The estimator selects the highest 35 indexed years, treats missing years as zero, and divides their sum by 420, rounding down to a whole dollar. It then applies the PIA bend points for your eligibility year. The monthly estimates compare claiming at 62, at full retirement age, and at 70; they do not forecast future earnings or cost-of-living adjustments.
          </p>
          <section className="mb-5 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <h3 className="mb-2 font-semibold text-[#071530]">Illustrative quick-mode example, calculated by the estimator</h3>
            <p className="text-sm leading-relaxed text-slate-700">
              Using a birth year of {BENEFITS_ESTIMATOR_EXAMPLE.birthYear}, annual covered earnings of {formatMoney(BENEFITS_ESTIMATOR_EXAMPLE.averageAnnualEarnings)}, and {BENEFITS_ESTIMATOR_EXAMPLE.yearsWorked} consecutive years, the code produces an AIME of {formatMoney(exampleEstimate.aime)} per month and a PIA of {formatMoney(exampleEstimate.pia)} per month. Its estimated monthly benefits are {formatMoney(exampleEstimate.benefit62)} at 62, {formatMoney(exampleEstimate.benefitFra)} at full retirement age, and {formatMoney(exampleEstimate.benefit70)} at 70. These are outputs of the same calculation functions used by the interactive tool, not manually entered results.
            </p>
          </section>
          <p className="mb-4 text-sm leading-relaxed text-slate-700">
            Actual benefits can differ because this estimate does not import your complete earnings record, model future work, forecast COLAs, account for taxes or Medicare premiums, or cover every family-benefit or individual adjustment. Detailed mode only uses the years entered, so review gaps and amounts carefully. For a step-by-step explanation of the formula and its parts, read <Link href="/blog/how-social-security-benefits-are-calculated" className="font-semibold text-[#0b7357] underline underline-offset-2">how Social Security benefits are calculated</Link>. For an official record and personalized estimate, sign in to <a href="https://www.ssa.gov/myaccount/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0b7357] underline underline-offset-2">my Social Security</a>.
          </p>
          <p className="mb-2 text-xs font-semibold text-slate-600">Last reviewed: December 2026</p>
          <h3 className="mb-2 text-sm font-bold text-[#071530]">Sources</h3>
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li><a href="https://www.ssa.gov/oact/cola/AWI.html" target="_blank" rel="noopener noreferrer" className="text-[#0b7357] underline">SSA National Average Wage Index</a></li>
            <li><a href="https://www.ssa.gov/oact/cola/cbb.html" target="_blank" rel="noopener noreferrer" className="text-[#0b7357] underline">SSA contribution and benefit base</a></li>
            <li><a href="https://www.ssa.gov/oact/cola/bendpoints.html" target="_blank" rel="noopener noreferrer" className="text-[#0b7357] underline">SSA PIA bend points</a></li>
            <li><a href="https://www.ssa.gov/OACT/COLA/piaformula.html" target="_blank" rel="noopener noreferrer" className="text-[#0b7357] underline">SSA PIA formula</a></li>
            <li><a href="https://www.ssa.gov/benefits/retirement/planner/agereduction.html" target="_blank" rel="noopener noreferrer" className="text-[#0b7357] underline">SSA early-retirement benefit reductions</a></li>
            <li><a href="https://www.ssa.gov/benefits/retirement/planner/delayret.html" target="_blank" rel="noopener noreferrer" className="text-[#0b7357] underline">SSA delayed retirement credits</a></li>
          </ul>
        </article>
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-4 font-playfair text-xl font-bold text-[#071530]">Frequently asked questions</h2>
          <div className="space-y-4">
            {BENEFITS_ESTIMATOR_FAQ.map((entry) => (
              <div key={entry.question}>
                <h3 className="font-semibold text-slate-900">{entry.question}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{entry.answer}</p>
              </div>
            ))}
          </div>
        </section>
        <RelatedGuides
          guides={[
            {
              href: "/blog/social-security-full-retirement-age-2027",
              label: "Social Security full retirement age in 2027",
            },
            {
              href: "/blog/social-security-delayed-retirement-credits",
              label: "How delayed retirement credits affect benefits",
            },
            {
              href: "/blog/how-social-security-benefits-are-calculated",
              label: "How Social Security benefits are calculated",
            },
          ]}
        />
      </div>
    </>
  )
}
