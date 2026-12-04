import { describe, expect, it } from "vitest"
import { calculateBenefitEstimate } from "./benefits-estimator"
import { calculateEarningsTest } from "./earnings-test"
import {
  BENEFITS_ESTIMATOR_EXAMPLE,
  EARNINGS_TEST_EXAMPLE,
} from "./data/calculator-examples"
import { SSA_2026 } from "./data/2026"
import { SOCIAL_SECURITY_TAX_EXAMPLES } from "./data/social-security-tax"
import { createQuickEarningsRecord } from "./ssa/aime"
import { calculateTaxableSocialSecurity } from "./social-security-tax"

describe("calculator example calculations", () => {
  it("calculates both taxable-benefit examples with the shared IRS method", () => {
    const [singleExample, jointExample] = SOCIAL_SECURITY_TAX_EXAMPLES
    const single = calculateTaxableSocialSecurity(
      singleExample.annualBenefits,
      singleExample.adjustedGrossIncomeAndTaxExemptInterest,
      singleExample.filingStatus,
    )
    const joint = calculateTaxableSocialSecurity(
      jointExample.annualBenefits,
      jointExample.adjustedGrossIncomeAndTaxExemptInterest,
      jointExample.filingStatus,
    )

    expect(single.combinedIncome).toBe(35000)
    expect(single.taxableBenefits).toBe(5350)
    expect(joint.combinedIncome).toBe(55000)
    expect(joint.taxableBenefits).toBe(15350)
  })

  it("calculates the earnings-test example using the selected SSA limit and ratio", () => {
    const result = calculateEarningsTest(
      EARNINGS_TEST_EXAMPLE.annualEarnings,
      EARNINGS_TEST_EXAMPLE.reachedFraThisYear,
      SSA_2026.earningsTest,
    )

    expect(result.limit).toBe(SSA_2026.earningsTest.beforeFRA)
    expect(result.excess).toBe(
      EARNINGS_TEST_EXAMPLE.annualEarnings -
        SSA_2026.earningsTest.beforeFRA,
    )
    expect(result.withheld).toBe(
      Math.round(
        (result.excess / SSA_2026.earningsTest.beforeFRAWithholdingRatio) *
          SSA_2026.earningsTest.withholdingAmount,
      ),
    )
  })

  it("calculates the benefits-estimator example from the quick-mode inputs", () => {
    const earnings = createQuickEarningsRecord(
      BENEFITS_ESTIMATOR_EXAMPLE.birthYear,
      BENEFITS_ESTIMATOR_EXAMPLE.averageAnnualEarnings,
      BENEFITS_ESTIMATOR_EXAMPLE.yearsWorked,
    )
    const result = calculateBenefitEstimate(
      BENEFITS_ESTIMATOR_EXAMPLE.birthYear,
      earnings,
    )

    expect(result.aime).toBeGreaterThan(0)
    expect(result.pia).toBeGreaterThan(0)
    expect(result.benefit70).toBeGreaterThan(result.benefit62)
  })
})
