// Shared thresholds and rates keep the calculator and explanatory table in sync.
export const IRS_SOCIAL_SECURITY_TAX_THRESHOLDS = {
  combinedIncomeBenefitRate: 0.5,
  single: {
    lower: 25000,
    upper: 34000,
    belowThresholdRate: 0,
    firstTierRate: 0.5,
    maximumTaxableRate: 0.85,
  },
  marriedJoint: {
    lower: 32000,
    upper: 44000,
    belowThresholdRate: 0,
    firstTierRate: 0.5,
    maximumTaxableRate: 0.85,
  },
  source: "https://www.irs.gov/publications/p915",
} as const

export const SOCIAL_SECURITY_TAX_EXAMPLES = [
  {
    filingStatus: "single",
    annualBenefits: 30000,
    adjustedGrossIncomeAndTaxExemptInterest: 20000,
  },
  {
    filingStatus: "marriedJoint",
    annualBenefits: 40000,
    adjustedGrossIncomeAndTaxExemptInterest: 35000,
  },
] as const
