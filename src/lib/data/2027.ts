export const COLA_2027 = {
  year: 2027,
  /** Official percent announced by SSA. */
  colaPercent: 3.6 as number | null,
  /** ISO date SSA announced it. */
  announcedOn: "2026-10-14" as string | null,
  status: "official",
  label: "Official 2027 COLA announced",
  summary:
    "SSA announced the official 2027 Cost-of-Living Adjustment. Multiply your current monthly benefit by this percentage to see your gross increase.",
  announcementWindow:
    "The increase begins with benefits paid in January 2027. Medicare Part B premiums may reduce the net change.",
  source: "https://www.ssa.gov/oact/cola/",
  sourceLabel: "SSA — Cost-of-Living Adjustment",
} as const

export type Ssa2027Params = {
  year: 2027
  colaPercent: number
  taxableMaximum: number
  quarterOfCoverageAmount: number
  substantialGainfulActivity: {
    nonBlind: number
    blind: number
  }
  trialWorkPeriodMonthlyAmount: number
  maximumBenefitAtFullRetirementAge: number
  supplementalSecurityIncome: {
    individual: number
    couple: number
  }
  piaBendPoints: {
    first: number
    second: number
    rates: { first: number; second: number; third: number }
  }
  earningsTest: {
    beforeFRA: number
    yearOfFRA: number
    withholdingAmount: number
    beforeFRAWithholdingRatio: number
    yearOfFRAWithholdingRatio: number
  }
  source: string
  earningsTestSource: string
  sgaAndSsiSource: string
  maximumBenefitSource: string
}

export const SSA_2027: Ssa2027Params = {
  year: 2027,
  colaPercent: 3.6,
  taxableMaximum: 192300,
  quarterOfCoverageAmount: 1970,
  substantialGainfulActivity: {
    nonBlind: 1770,
    blind: 2950,
  },
  trialWorkPeriodMonthlyAmount: 1270,
  maximumBenefitAtFullRetirementAge: 4188,
  supplementalSecurityIncome: {
    individual: 1029,
    couple: 1544,
  },
  piaBendPoints: {
    first: 1340,
    second: 8077,
    rates: { first: 0.9, second: 0.32, third: 0.15 },
  },
  earningsTest: {
    beforeFRA: 25560,
    yearOfFRA: 67920,
    withholdingAmount: 1,
    beforeFRAWithholdingRatio: 2,
    yearOfFRAWithholdingRatio: 3,
  },
  source: "https://www.ssa.gov/oact/cola/",
  earningsTestSource: "https://www.ssa.gov/oact/cola/",
  sgaAndSsiSource: "https://www.ssa.gov/news/en/cola/factsheets/2027.html",
  maximumBenefitSource: "https://www.ssa.gov/faqs/en/questions/KA-01897.html",
} as const

export const FRA_2027_CHART = [
  {
    birthYear: "1958",
    fra: "66 years, 8 months",
    age62BenefitPercent: 71.67,
    age70BenefitPercent: 126.67,
  },
  {
    birthYear: "1959",
    fra: "66 years, 10 months",
    age62BenefitPercent: 70.83,
    age70BenefitPercent: 125.33,
  },
  {
    birthYear: "January 2–December 31, 1960",
    fra: "67 years",
    age62BenefitPercent: 70,
    age70BenefitPercent: 124,
  },
  {
    birthYear: "1961 or later",
    fra: "67 years",
    age62BenefitPercent: 70,
    age70BenefitPercent: 124,
  },
] as const

export const FRA_SOURCE =
  "https://www.ssa.gov/benefits/retirement/planner/agereduction.html"

export const MEDICARE_2027 = {
  year: 2027,
  partBStandardPremium: null, // CMS has not published it yet
  partBDeductible: null,
  partADeductible: null,
  partDDeductible: null,
  partDOOPThreshold: null,
  irmmaaBrackets: [],
  source: "https://www.cms.gov/medicare/eligibility-and-enrollment/medicare-part-b-premiums",
} as const