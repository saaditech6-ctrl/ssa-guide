
export const BENEFITS_ESTIMATOR_SUPPORTED_BIRTH_YEARS = {
  minimum: 1943,
  maximum: 1965,
} as const

export const BENEFITS_ESTIMATOR_EXAMPLE = {
  birthYear: 1960,
  averageAnnualEarnings: 50000,
  yearsWorked: 35,
} as const

export const EARNINGS_TEST_EXAMPLE = {
  annualEarnings: 35000,
  reachedFraThisYear: false,
} as const
