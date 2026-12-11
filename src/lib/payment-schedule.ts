export type PaymentSchedule2027Month = {
  month: string
  secondWednesday: string
  thirdWednesday: string
  fourthWednesday: string
  thirdDayPayment: string
  ssiPayment: string
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const

const FEDERAL_HOLIDAYS_2027 = new Set([
  "2027-01-01",
  "2027-01-18",
  "2027-02-15",
  "2027-05-31",
  "2027-06-18",
  "2027-07-05",
  "2027-09-06",
  "2027-10-11",
  "2027-11-11",
  "2027-11-25",
  "2027-12-24",
])

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function getDate(year: number, monthIndex: number, day: number): Date {
  return new Date(Date.UTC(year, monthIndex, day))
}

function getNthWednesday(monthIndex: number, occurrence: number): string {
  const firstDay = getDate(2027, monthIndex, 1)
  const daysUntilWednesday = (3 - firstDay.getUTCDay() + 7) % 7
  const day = 1 + daysUntilWednesday + (occurrence - 1) * 7
  return toIsoDate(getDate(2027, monthIndex, day))
}

function precedingBusinessDay(date: Date): string {
  const adjusted = new Date(date)
  while (
    adjusted.getUTCDay() === 0 ||
    adjusted.getUTCDay() === 6 ||
    FEDERAL_HOLIDAYS_2027.has(toIsoDate(adjusted))
  ) {
    adjusted.setUTCDate(adjusted.getUTCDate() - 1)
  }
  return toIsoDate(adjusted)
}

export function getPaymentSchedule2027(): PaymentSchedule2027Month[] {
  return MONTHS.map((month, monthIndex) => ({
    month,
    secondWednesday: getNthWednesday(monthIndex, 2),
    thirdWednesday: getNthWednesday(monthIndex, 3),
    fourthWednesday: getNthWednesday(monthIndex, 4),
    thirdDayPayment: precedingBusinessDay(getDate(2027, monthIndex, 3)),
    ssiPayment: precedingBusinessDay(getDate(2027, monthIndex, 1)),
  }))
}
