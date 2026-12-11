import { getPaymentSchedule2027 } from "./payment-schedule"

export function renderPaymentSchedule2027Table(): string {
  const rows = getPaymentSchedule2027()
    .map(
      (row) => `<tr>
<td class="border p-3">${row.month}</td>
<td class="border p-3">${row.secondWednesday}</td>
<td class="border p-3">${row.thirdWednesday}</td>
<td class="border p-3">${row.fourthWednesday}</td>
<td class="border p-3">${row.thirdDayPayment}</td>
<td class="border p-3">${row.ssiPayment}</td>
</tr>`,
    )
    .join("\n")

  return `<div class="my-6 overflow-x-auto">
<table class="min-w-full border border-slate-300 text-sm">
<thead><tr>
<th class="border p-3 text-left">Month</th>
<th class="border p-3 text-left">2nd Wednesday</th>
<th class="border p-3 text-left">3rd Wednesday</th>
<th class="border p-3 text-left">4th Wednesday</th>
<th class="border p-3 text-left">Payment on the 3rd</th>
<th class="border p-3 text-left">SSI payment</th>
</tr></thead>
<tbody>${rows}</tbody>
</table>
</div>`
}
