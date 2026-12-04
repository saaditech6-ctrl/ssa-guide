import {
  benefitAtAge,
  breakEvenAge,
  fraMonthsForBirthYear,
} from "./benefit-math"
import {
  computeAime,
  computePia,
  indexEarnings,
  type EarningsByYear,
} from "./ssa/aime"

export const BENEFITS_ESTIMATOR_FAQ = [
  {
    question: "What information do I need to use the estimator?",
    answer:
      "Quick mode asks for your birth year, average annual covered earnings, and years worked. It repeats that earnings amount over consecutive years ending when you turn 60. Detailed mode lets you enter covered earnings separately by year.",
  },
  {
    question: "Is this an official Social Security benefit estimate?",
    answer:
      "No. This educational estimate does not use your complete Social Security earnings record or include every personal adjustment. Check your Social Security account for your official record and estimate.",
  },
  {
    question: "How is my AIME calculated?",
    answer:
      "The estimator caps earnings at each year's taxable maximum, wage-indexes earnings before age 60, selects the highest 35 years, fills missing years with zero, and divides by 420 with the result rounded down to a dollar.",
  },
  {
    question: "Does the estimate include future cost-of-living adjustments?",
    answer:
      "No. It applies the bend points for the year you turn 62 and the claiming-age adjustment. It does not forecast future COLAs or future earnings.",
  },
] as const

export function calculateBenefitEstimate(
  birthYear: number,
  earnings: EarningsByYear,
) {
  const aime = computeAime(indexEarnings(earnings, birthYear))
  const eligibilityYear = birthYear + 62
  const pia = computePia(aime, eligibilityYear)
  const fraMonths = fraMonthsForBirthYear(birthYear)
  const benefit62 = benefitAtAge(pia, 62 * 12, fraMonths)
  const benefitFra = benefitAtAge(pia, fraMonths, fraMonths)
  const benefit70 = benefitAtAge(pia, 70 * 12, fraMonths)

  return {
    aime,
    pia,
    fraMonths,
    eligibilityYear,
    benefit62,
    benefitFra,
    benefit70,
    breakEven62Fra: breakEvenAge(62 * 12, benefit62, fraMonths, benefitFra),
    breakEvenFra70: breakEvenAge(fraMonths, benefitFra, 70 * 12, benefit70),
    breakEven6270: breakEvenAge(62 * 12, benefit62, 70 * 12, benefit70),
  }
}
