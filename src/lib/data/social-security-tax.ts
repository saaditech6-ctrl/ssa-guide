export type SocialSecurityTaxYear = 2026 | 2027

type FilingStatusThresholds = {
  lower: number
  upper: number
  belowThresholdRate: number
  firstTierRate: number
  maximumTaxableRate: number
}

type SocialSecurityTaxParameters = {
  year: SocialSecurityTaxYear
  combinedIncomeBenefitRate: number
  single: FilingStatusThresholds
  marriedJoint: FilingStatusThresholds
  source: string
  status: "official" | "provisional"
}

const IRS_PUBLICATION_915 = "https://www.irs.gov/publications/p915"

export const SOCIAL_SECURITY_TAX_DATA: Record<
  SocialSecurityTaxYear,
  SocialSecurityTaxParameters
> = {
  2026: {
    year: 2026,
    // IRS Publication 915 (2026), "Base amount," "Maximum taxable part," and Worksheet 1.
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
    source: IRS_PUBLICATION_915,
    status: "official",
  },
  2027: {
    year: 2027,
    // TODO(verify): Reconfirm these fixed thresholds when IRS Publication 915 for 2027 returns is published.
    // Until then, these use the latest published thresholds from IRS Publication 915 (2026).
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
    source: IRS_PUBLICATION_915,
    status: "provisional",
  },
}

// Keep existing article data tied to the latest IRS-verified tax-year figures.
export const IRS_SOCIAL_SECURITY_TAX_THRESHOLDS = SOCIAL_SECURITY_TAX_DATA[2026]

export const SOCIAL_SECURITY_TAX_EXAMPLES = [
  {
    id: "irs-2026-single-example-1",
    label: "Single filer (IRS Publication 915, 2026, page 8, Example 1)",
    filingStatus: "single",
    taxYear: 2026,
    annualBenefits: 5980,
    adjustedGrossIncomeAndTaxExemptInterest: 28990,
    citation: "IRS Publication 915 (2026), page 8, Example 1.",
  },
  {
    id: "illustrative-joint-example",
    label: "Married filing jointly (illustrative example)",
    filingStatus: "marriedJoint",
    taxYear: 2026,
    annualBenefits: 40000,
    adjustedGrossIncomeAndTaxExemptInterest: 35000,
    citation: "Illustrative inputs; result calculated by this tool.",
  },
] as const
