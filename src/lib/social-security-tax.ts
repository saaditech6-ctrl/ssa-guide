import {
  IRS_SOCIAL_SECURITY_TAX_THRESHOLDS,
} from "./data/social-security-tax"

export type TaxFilingStatus = "single" | "marriedJoint"

export function calculateTaxableSocialSecurity(
  annualBenefits: number,
  adjustedGrossIncomeAndTaxExemptInterest: number,
  filingStatus: TaxFilingStatus,
) {
  const thresholds = IRS_SOCIAL_SECURITY_TAX_THRESHOLDS[filingStatus]
  const combinedIncome =
    adjustedGrossIncomeAndTaxExemptInterest +
    annualBenefits * IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.combinedIncomeBenefitRate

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
