import { describe, expect, it } from "vitest"
import { getPaymentSchedule2027 } from "./payment-schedule"

describe("2027 Social Security payment schedule", () => {
  const schedule = getPaymentSchedule2027()

  it("returns all twelve months and each Wednesday payment date", () => {
    expect(schedule).toHaveLength(12)
    expect(schedule[0]).toMatchObject({
      month: "January",
      secondWednesday: "2027-01-13",
      thirdWednesday: "2027-01-20",
      fourthWednesday: "2027-01-27",
    })
  })

  it("moves weekend and holiday dates to the preceding business day", () => {
    expect(schedule[0].thirdDayPayment).toBe("2026-12-31")
    expect(schedule[0].ssiPayment).toBe("2026-12-31")
    expect(schedule[4].ssiPayment).toBe("2027-04-30")
    expect(schedule[7].ssiPayment).toBe("2027-07-30")
  })

  // TODO(verify): compare against SSA's official 2027 schedule when it is provided.
  it.todo("matches SSA's official 2027 payment schedule")
})
