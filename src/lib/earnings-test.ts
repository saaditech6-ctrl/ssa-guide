type EarningsTestLimits = {
  beforeFRA: number
  yearOfFRA: number
  withholdingAmount: number
  beforeFRAWithholdingRatio: number
  yearOfFRAWithholdingRatio: number
}

export function calculateEarningsTest(
  annualEarnings: number,
  reachedFraThisYear: boolean,
  limits: EarningsTestLimits,
) {
  const earnings = Math.max(
    0,
    Number.isFinite(annualEarnings) ? annualEarnings : 0,
  )
  const limit = reachedFraThisYear ? limits.yearOfFRA : limits.beforeFRA
  const withholdingRatio = reachedFraThisYear
    ? limits.yearOfFRAWithholdingRatio
    : limits.beforeFRAWithholdingRatio
  const excess = Math.max(0, earnings - limit)
  const withheld = Math.round(
    (excess / withholdingRatio) * limits.withholdingAmount,
  )
  const percentageWithheld =
    earnings > 0 ? Math.min(100, Math.round((withheld / earnings) * 1000) / 10) : 0

  return {
    limit,
    excess: Math.round(excess),
    withheld,
    percentageWithheld,
    rule:
      excess > 0
        ? `$${limits.withholdingAmount} is withheld for every $${withholdingRatio} you earn above the limit.`
        : "Your earnings are within the statutory safe zone. No money will be withheld.",
  }
}
