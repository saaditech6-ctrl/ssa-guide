import {
  SOCIAL_SECURITY_TAX_DATA,
  type SocialSecurityTaxYear,
} from "./data/social-security-tax"

export type TaxFilingStatus = "single" | "marriedJoint"

export function calculateTaxableSocialSecurity(
  annualBenefits: number,
  adjustedGrossIncomeAndTaxExemptInterest: number,
  filingStatus: TaxFilingStatus,
  taxYear: SocialSecurityTaxYear,
) {
  const parameters = SOCIAL_SECURITY_TAX_DATA[taxYear]
  const thresholds = parameters[filingStatus]
  const combinedIncome =
    adjustedGrossIncomeAndTaxExemptInterest +
    annualBenefits * parameters.combinedIncomeBenefitRate

  let taxableBenefits = 0
  if (combinedIncome > thresholds.upper) {
    taxableBenefits = Math.min(
      annualBenefits * thresholds.maximumTaxableRate,
      (combinedIncome - thresholds.upper) * thresholds.maximumTaxableRate +
        (thresholds.upper - thresholds.lower) * thresholds.firstTierRate,
    )
  } else if (combinedIncome > thresholds.lower) {
    taxableBenefits = Math.min(
      annualBenefits * thresholds.firstTierRate,
      (combinedIncome - thresholds.lower) * thresholds.firstTierRate,
    )
  }

  taxableBenefits = Math.max(0, taxableBenefits)
  return {
    combinedIncome,
    taxableBenefits,
    taxablePercentage:
      annualBenefits > 0 ? (taxableBenefits / annualBenefits) * 100 : 0,
  }
}
