import { COLA_SERIES, firstPaidYear } from "./data/cola-history"
import { IRS_SOCIAL_SECURITY_TAX_THRESHOLDS } from "./data/social-security-tax"
import { renderPaymentSchedule2027Table } from "./article-tables"

const colaHistoryRows = COLA_SERIES.map((row) => {
  const benefitsFirstPaid =
    row.year <= 1982
      ? "June benefits (paid in July)"
      : `December benefits (paid January ${firstPaidYear(row)})`

  return `<tr><td>${row.year}</td><td>${row.percent.toFixed(1)}%</td><td>${benefitsFirstPaid}</td></tr>`
}).join("\n")

const recentColaRows = COLA_SERIES
  .filter((row) => firstPaidYear(row) >= 2018 && firstPaidYear(row) <= 2027)
  .map((row) => {
    const paidYear = firstPaidYear(row)
    const periodNote =
      paidYear === 2026
        ? `Dec ${row.year} effective (+$56/mo SSA avg)`
        : paidYear === 2027
          ? `Dec ${row.year} effective (+$75/mo SSA avg)`
          : `Dec ${row.year} effective (paid Jan ${paidYear})`

    return `<tr><td>${paidYear}</td><td>${row.percent.toFixed(1)}%</td><td>${periodNote}</td></tr>`
  })
  .join("\n")

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  lastUpdated: string;
  updatedDate?: string;
  readTime: string;
  featured?: boolean;
  noindex?: boolean;
  image: string;
  imageAlt: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  searchIntent?: string;
  relatedTools?: { href: string; label: string; description: string }[];
  videoUrl?: string;
  videoTitle?: string;
}

export const articles: Article[] = [
  {
    slug: "social-security-state-cyberattack-update-2026",
    relatedTools: [
      {
        href: "/blog/social-security-payment-schedule-2027",
        label: "2027 Social Security Payment Schedule",
        description: "Check the published dates for retirement, SSDI, and SSI payments.",
      },
      {
        href: "/blog/my-social-security-account-complete-guide",
        label: "My Social Security Account Guide",
        description: "Learn how to check your benefit information through your official account.",
      },
      {
        href: "/calculators/office-locator",
        label: "Find a Social Security Office",
        description: "Prepare for an in-person visit if you need help with an SSA matter.",
      },
    ],
    title: "SSA Suspends Some State Connections After Cyberattacks: What It Means for Benefits",
    metaTitle: "SSA Cyberattack Update: Will Benefits Be Delayed?",
    metaDescription: "SSA paused some state unemployment links after cyberattacks. Get the Dec. 14, 2026 update, possible claim effects, and what it means for Social Security checks.",
    excerpt: "SSA temporarily suspended some state unemployment-system connections as a precaution after cyberattacks hit state agencies. Here is what is known, what remains unclear, and what claimants should do.",
    primaryKeyword: "Social Security cyberattack",
    secondaryKeywords: [
      "SSA cyberattack December 2026",
      "Social Security checks delayed cyberattack",
      "SSA state unemployment connections",
      "state unemployment claims cyberattack",
    ],
    searchIntent: "Understand SSA's temporary disconnection of some state unemployment systems, the possible effect on claims, and whether Social Security benefit payments are affected.",
    image: "/images/articles/social-security-state-cyberattack-update-2026.webp",
    imageAlt: "A Social Security information card and a state unemployment claim portal are separated by a temporary connection pause and protected by a security shield.",
    category: "News & Updates",
    author: "Amine Saadi",
    date: "2026-12-14",
    lastUpdated: "2026-12-14",
    readTime: "6 min read",
    featured: false,
    content: `<div class="my-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
<p class="m-0 text-sm leading-6 text-emerald-950"><strong>Quick answer:</strong> On December 12, 2026, the Social Security Administration (SSA) said it had temporarily suspended connections with state unemployment insurance systems as a precaution after cyberattacks affected state systems. News reports describe possible effects on some unemployment claims, especially identity checks for new applications. They do not report that SSA suspended retirement, Social Security Disability Insurance (SSDI), or Supplemental Security Income (SSI) payments.</p>
</div>
<p class="text-sm text-slate-600"><strong>Reporting updated December 14, 2026.</strong> The situation and state-by-state service status may change. Check your state agency and SSA for current notices.</p>

<h2>What Happened Between SSA and State Systems?</h2>
<p>SSA temporarily disconnected some digital links with state unemployment insurance (UI) systems after a series of cyberattacks affected state government systems. SSA described the move as a protective step to safeguard agency systems and personal information. The agency said it was working with federal partners to restore connections for systems that were not affected or had been confirmed secure.</p>
<p>The Associated Press reported on December 12 that SSA had not provided a timetable for restoring all connections. In a separate report published December 14, Recorded Future News said 17 state unemployment systems had been affected during the preceding week and at least seven had shut down their systems entirely. Those figures refer to state unemployment systems, not to 17 SSA systems.</p>
<p class="text-xs text-slate-400 mt-1">Sources: <a href="https://www.cnbc.com/2026/12/12/social-security-cuts-off-some-state-connections-amid-cyberattacks.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Associated Press reporting via CNBC, December 12</a>; <a href="https://therecord.media/social-security-cuts-links-to-state-systems-unemployment" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">The Record from Recorded Future News, December 14</a></p>

<h2>Could the Connection Pause Affect Unemployment Claims?</h2>
<p>Potentially, depending on the state and the systems it uses. State unemployment agencies may use information held by SSA to verify the identity of people filing claims. If a state cannot access that information, it may need another verification method or additional time to process some new claims. The effect on ongoing claims may be different, and each state controls its own unemployment program.</p>
<p>The U.S. Department of Labor describes unemployment insurance as a joint federal-state program, with benefits administered by each state. For current filing instructions, deadlines, and outage notices, contact the unemployment agency in the state where you worked; do not assume that another state's process or deadline applies to you.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.dol.gov/general/topic/unemployment-insurance" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">U.S. Department of Labor — Unemployment Insurance</a></p>

<h2>Are Social Security Checks Being Delayed?</h2>
<p>The reports available as of December 14 describe temporary connections between SSA and state unemployment insurance systems. They do <strong>not</strong> report a suspension or delay of regular Social Security retirement, SSDI, or SSI payments because of this action. That distinction matters: state unemployment benefits are separate from Social Security benefits, even though state agencies may use SSA information when checking a claim.</p>
<p>The reporting also does not establish that SSA's own benefit systems were breached or that an individual's Social Security record was exposed. A precautionary disconnection is not, on its own, evidence that data was stolen. For your own deposit date or account information, use SSA's official channels and see our <a href="/blog/social-security-payment-schedule-2027" class="underline text-amber-700 font-bold">2027 Social Security payment schedule</a> and <a href="/blog/my-social-security-account-complete-guide" class="underline text-amber-700 font-bold">my Social Security account guide</a>.</p>

<h2>What Should You Do if You Are Filing for Unemployment?</h2>
<ol>
  <li><strong>Use your state's official unemployment website or phone line.</strong> Check for current outage notices and instructions before submitting personal information.</li>
  <li><strong>Keep meeting your state's filing and certification deadlines.</strong> If a portal is unavailable, follow the state agency's published alternative instructions rather than waiting for an assumed automatic extension.</li>
  <li><strong>Save records of attempted submissions.</strong> Keep confirmation numbers, dates, screenshots of error messages, and notes about calls to the state agency.</li>
  <li><strong>Ask the state agency how to proceed.</strong> It can tell you whether another identity-verification method is available and whether an outage changes any deadline.</li>
</ol>
<p>If you receive Social Security, continue to follow official SSA notices for your own benefit. Do not rely on social-media posts or unsolicited messages to determine whether your payment or personal record is affected.</p>

<h2>What Is Still Unknown?</h2>
<p>As of December 14, reporting had not established when every suspended state connection would be restored, which applicants in each state would need another verification route, or whether any delayed claims would be backlogged. SSA said it planned to restore access for state systems after they were confirmed secure, but did not announce a universal reconnection date. State agencies may issue different updates as their systems recover.</p>

<h2>Frequently Asked Questions</h2>
<h3>Did SSA shut down Social Security benefits because of a cyberattack?</h3>
<p>No shutdown of retirement, SSDI, or SSI benefits was reported in the coverage reviewed through December 14, 2026. The reported action was a temporary suspension of some connections with state unemployment insurance systems.</p>

<h3>Could a new unemployment claim take longer?</h3>
<p>It could, if the state needs SSA information for identity verification and cannot use its usual connection. The effect depends on the state and any alternative process it adopts. Follow your state agency's instructions.</p>

<h3>Does this mean my Social Security number was stolen?</h3>
<p>Not based on the reporting cited here. The reports describe attacks on state systems and a precautionary SSA connection pause; they do not establish that SSA's own systems were breached or that a particular person's information was exposed.</p>

<h2>Sources and Reporting</h2>
<ol>
  <li><strong>Associated Press, via CNBC</strong> — <a href="https://www.cnbc.com/2026/12/12/social-security-cuts-off-some-state-connections-amid-cyberattacks.html" target="_blank" rel="noopener noreferrer">Social Security Administration cuts off some computer connections from states amid cyberattacks</a>, December 12, 2026.</li>
  <li><strong>The Record from Recorded Future News</strong> — <a href="https://therecord.media/social-security-cuts-links-to-state-systems-unemployment" target="_blank" rel="noopener noreferrer">Social Security Administration cuts links to state systems</a>, December 14, 2026.</li>
  <li><strong>U.S. Department of Labor</strong> — <a href="https://www.dol.gov/general/topic/unemployment-insurance" target="_blank" rel="noopener noreferrer">Unemployment Insurance</a>, program overview and state filing guidance.</li>
</ol>
<p><em>This article summarizes publicly available reporting and is for general information only. It is not legal, financial, or benefits advice. Check SSA and your state unemployment agency for current, case-specific instructions.</em></p>`,
  },
  {
    slug: "cola-updates",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "See how a 3.6% COLA changes your benefit estimate.",
      },
      {
        href: "/calculators/earnings-test",
        label: "Social Security Earnings Test Calculator",
        description: "Check the 2027 $25,560 and $67,920 earnings limits.",
      },
      {
        href: "/calculators/medicare-cost",
        label: "Medicare Cost & IRMAA Calculator",
        description: "See how the $209.40 2027 Part B premium affects net income.",
      },
    ],
    title: "2027 Social Security COLA Is 3.6%: What It Means for Your Check",
    metaTitle: "2027 Social Security COLA: 3.6% Increase Announced",
    metaDescription: "SSA announced a 3.6% COLA for 2027. See when it starts, how the $209.40 Medicare Part B premium affects your net raise, and 2027 earnings limits.",
    primaryKeyword: "Social Security COLA 2027",
    secondaryKeywords: ["COLA increase 2027", "Social Security raise 2027", "3.6% COLA", "2027 benefit increase"],
    searchIntent: "Find the official 2027 COLA, learn when it starts, and work out how it changes a net Social Security check.",
    excerpt: "SSA announced a 3.6% cost-of-living adjustment for 2027. Here is when it starts, how CMS's $209.40 Part B premium affects your net raise, and the new 2027 SSA limits.",
    image: "/images/articles/cola-updates.webp",
    imageAlt: "An upward benefit chart and updated payment card illustrate the 2027 Social Security cost-of-living increase.",
    category: "COLA Updates",
    author: "Amine Saadi",
    date: "2026-05-05",
    lastUpdated: "2026-12-12",
    readTime: "5 min read",
    featured: false,
    content: `<div class="my-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
<p class="m-0 text-sm leading-6 text-emerald-950"><strong>Quick answer:</strong> COLA means cost-of-living adjustment. Each January, the Social Security Administration (SSA) applies the annual adjustment to benefits using the Consumer Price Index for Urban Wage Earners and Clerical Workers (CPI-W). For benefits payable in January 2027, the official COLA is 3.6%. The adjustment changes your gross benefit before deductions such as the 2027 standard Medicare Part B premium ($209.40/month).</p>
</div>
<p class="mt-2 text-sm font-semibold text-slate-700">See your own dollar increase, net Medicare Part B impact, and the 2027 earnings limits below.</p>
<p class="text-sm text-slate-700">For an explanation of how SSA calculates COLA, read <a href="/blog/social-security-cola" class="font-semibold underline">how Social Security COLA works</a>. Compare all official 2027 figures on our <a href="/social-security-2027-numbers" class="font-semibold underline">2027 Social Security numbers table</a>.</p>

<p>The Social Security Administration (SSA) announced on October 14, 2026 that Social Security and Supplemental Security Income (SSI) benefits for 76 million Americans will rise <strong>3.6%</strong> in 2027. That is larger than the 2.8% cost-of-living adjustment (COLA) for 2026.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Cost-of-Living Adjustment</a></p>

<h2>What the 3.6% COLA Means</h2>
<ul>
  <li><strong>Social Security:</strong> the increase begins with benefits payable in January 2027 for nearly 72 million beneficiaries. SSA estimates the average retirement benefit rises by about $75 per month (from roughly $2,095 to $2,170).</li>
  <li><strong>SSI:</strong> increased payments to about 7.3 million recipients begin on December 31, 2026 (because January 1 is a federal holiday).</li>
  <li><strong>How it was set:</strong> the COLA reflects the rise in the average CPI-W from the third quarter of 2025 to the third quarter of 2026.</li>
</ul>

<h2>How to Work Out Your Own Gross and Net Increase</h2>
<p>Multiply your current monthly gross benefit by 0.036. For example, a $2,000 monthly benefit rises by $72, to $2,072. A $1,500 benefit rises by $54. SSA applies its own rounding rules, so your exact amount may differ by a dollar or less.</p>
<p>Your take-home increase will generally be smaller than the headline percentage if Medicare Part B premiums are deducted from your Social Security check. On November 17, 2026, CMS finalized the 2027 standard Part B premium at <strong>$209.40 per month</strong>, an increase of <strong>$6.50</strong> over 2026's $202.90 rate. For an average retiree receiving a $75 gross COLA increase, that $6.50 Part B rise leaves a net gain of roughly <strong>$68.50 per month</strong> before any federal tax withholding or IRMAA surcharges.</p>
<p class="text-xs text-slate-400 mt-1">Sources: <a href="https://www.ssa.gov/news/en/cola/index.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — COLA information</a> &amp; <a href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">CMS — 2027 Medicare Part B Premiums</a></p>

<h2>Other 2027 Figures SSA Announced</h2>
<ul>
  <li><strong>Taxable maximum:</strong> the maximum earnings subject to the Social Security tax rises to $192,300 from $184,500.</li>
  <li><strong>Earnings test, under full retirement age:</strong> SSA deducts $1 in benefits for each $2 earned above $25,560.</li>
  <li><strong>Earnings test, year you reach full retirement age:</strong> the limit rises to $67,920 ($1 withheld per $3 earned above the limit prior to the FRA month).</li>
  <li><strong>Maximum benefit at FRA (67):</strong> rises to $4,188/month (up from $4,152 in 2026), and up to $5,358/month at age 70.</li>
</ul>
<p>See our guides on the <a href="/blog/social-security-earnings-test-limit">earnings test</a> and the <a href="/blog/social-security-cola">COLA formula</a>. For earlier years, see <a href="/blog/historical-social-security-cola-increases">historical COLA increases</a>.</p>

<h2>When Will You See Your New Amount?</h2>
<p>Beneficiaries who had a personal <em>my Social Security</em> account and opted into paperless notices by November 18, 2026 can view their 2027 COLA notice online in their Message Center in late November and December. Everyone else receives their official COLA notice by mail throughout December 2026.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>What is the Social Security COLA for 2027?</h3>
<p>The 2027 COLA is 3.6%, announced by SSA on October 14, 2026. It applies to Social Security benefits payable in January 2027 and SSI payments beginning December 31, 2026.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Cost-of-Living Adjustment</a></p>

<h3>How is the COLA determined?</h3>
<p>SSA compares the average CPI-W for the third quarter of the current year with the average for the third quarter of the last year in which a COLA took effect. The percentage increase, rounded to the nearest tenth of a percent, is the COLA.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Cost-of-Living Adjustment</a></p>

<h3>Can the COLA be 0%?</h3>
<p>Yes. If the third-quarter CPI-W average does not exceed the prior baseline, there is no COLA, and benefits do not fall.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Cost-of-Living Adjustment</a></p>`
  },
  {
    slug: "medicare-2027-costs-premiums-guide",
    relatedTools: [
      {
        href: "/calculators/medicare-cost",
        label: "Medicare Cost & IRMAA Calculator",
        description: "Estimate your 2027 Part B premium and IRMAA surcharge by MAGI.",
      },
    ],
    title: "2027 Medicare Costs: Official Part B Premiums, IRMAA & Deductibles",
    metaTitle: "2027 Medicare Costs: $209.40 Part B & IRMAA Brackets",
    metaDescription: "Official 2027 Medicare rates from CMS: $209.40 Part B premium, $292 deductible, $1,776 Part A deductible, $2,400 Part D cap, and 2027 IRMAA brackets.",
    primaryKeyword: "Medicare 2027 costs Part B premium",
    secondaryKeywords: ["IRMAA surcharge 2027", "Medicare premiums 2027", "Part A deductible 2027", "Part D out of pocket cap 2027"],
    searchIntent: "Find official 2027 Medicare costs, Part B premiums, Part D caps, and IRMAA surcharges to plan retirement healthcare expenses.",
    excerpt: "CMS finalized 2027 Medicare costs: the Part B standard premium rises to $209.40/month, the Part B deductible is $292, and the Part D out-of-pocket cap is $2,400. See full 2027 IRMAA brackets.",
    image: "/images/articles/medicare-2027-costs-premiums-guide.webp",
    imageAlt: "A Medicare card, medical cross, and cost summary illustrate 2027 premiums and deductibles.",
    category: "Medicare",
    author: "Amine Saadi",
    date: "2026-06-02",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    content: `<p>On November 17, 2026, the Centers for Medicare &amp; Medicaid Services (CMS) officially released the <strong>2027 Medicare premiums, deductibles, and coinsurance amounts</strong>. Whether you are enrolled in Original Medicare or comparing Medicare Advantage and Part D drug plans, understanding these finalized 2027 figures helps you estimate your net retirement cash flow alongside the 3.6% 2027 Social Security COLA.</p>

<h2>Official 2027 Medicare Premiums and Deductibles (vs. 2026)</h2>
<p>The table below compares CMS's official 2027 rates against 2026 baseline figures:</p>

<table>
  <thead>
    <tr>
      <th>Medicare Component</th>
      <th>2026 Official</th>
      <th>2027 Official</th>
      <th>What It Covers</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Part B Standard Monthly Premium</strong></td>
      <td>$202.90 / month</td>
      <td><strong>$209.40 / month</strong> (+$6.50)</td>
      <td>Doctor visits, outpatient care, preventive services, and durable medical equipment</td>
    </tr>
    <tr>
      <td><strong>Part B Annual Deductible</strong></td>
      <td>$283 / year</td>
      <td><strong>$292 / year</strong> (+$9)</td>
      <td>Initial out-of-pocket threshold before Part B 80/20 coinsurance begins</td>
    </tr>
    <tr>
      <td><strong>Part A Inpatient Hospital Deductible</strong></td>
      <td>$1,736 / benefit period</td>
      <td><strong>$1,776 / benefit period</strong> (+$40)</td>
      <td>Covers the first 60 days of Medicare-covered inpatient hospital care</td>
    </tr>
    <tr>
      <td><strong>Part A Hospital Coinsurance (Days 61–90)</strong></td>
      <td>$434 / day</td>
      <td><strong>$444 / day</strong></td>
      <td>Daily inpatient copay after day 60 in a benefit period</td>
    </tr>
    <tr>
      <td><strong>Part A Lifetime Reserve Days (Days 91+)</strong></td>
      <td>$868 / day</td>
      <td><strong>$888 / day</strong></td>
      <td>Daily copay for up to 60 lifetime reserve days</td>
    </tr>
    <tr>
      <td><strong>Skilled Nursing Facility (Days 21–100)</strong></td>
      <td>$217.00 / day</td>
      <td><strong>$222.00 / day</strong></td>
      <td>Daily coinsurance after the first 20 days ($0 copay for days 1–20)</td>
    </tr>
    <tr>
      <td><strong>Part D Maximum Standard Deductible</strong></td>
      <td>$615 / year</td>
      <td><strong>$700 / year</strong></td>
      <td>Maximum annual deductible a Part D drug plan can charge</td>
    </tr>
    <tr>
      <td><strong>Part D Annual Out-of-Pocket Cap</strong></td>
      <td>$2,100 / year</td>
      <td><strong>$2,400 / year</strong></td>
      <td>Hard annual cap on covered Part D prescription drug costs</td>
    </tr>
  </tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">CMS — 2027 Medicare Parts A &amp; B Premiums and Deductibles</a></p>

<h2>2027 Medicare Part B IRMAA Brackets (Based on 2025 Income)</h2>
<p>Higher-income beneficiaries pay an <strong>Income-Related Monthly Adjustment Amount (IRMAA)</strong> in addition to the $209.40 standard Part B premium (and a separate Part D IRMAA surcharge). For 2027 premiums, SSA looks at your <strong>2025 Modified Adjusted Gross Income (MAGI)</strong> reported to the IRS. The 2027 standard income threshold rises to <strong>$112,000</strong> for single filers (up from $109,000 in 2026) and <strong>$224,000</strong> for married couples filing jointly (up from $218,000).</p>

<table>
  <thead>
    <tr>
      <th>2025 Individual Tax Return (MAGI)</th>
      <th>2025 Joint Tax Return (MAGI)</th>
      <th>2027 Part B Surcharge</th>
      <th>2027 Total Monthly Part B Premium</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>$112,000 or less</td>
      <td>$224,000 or less</td>
      <td>$0.00</td>
      <td><strong>$209.40</strong></td>
    </tr>
    <tr>
      <td>$112,001 – $141,000</td>
      <td>$224,001 – $282,000</td>
      <td>+$83.70</td>
      <td><strong>$293.10</strong></td>
    </tr>
    <tr>
      <td>$141,001 – $177,000</td>
      <td>$282,001 – $354,000</td>
      <td>+$209.40</td>
      <td><strong>$418.80</strong></td>
    </tr>
    <tr>
      <td>$177,001 – $212,000</td>
      <td>$354,001 – $424,000</td>
      <td>+$335.00</td>
      <td><strong>$544.40</strong></td>
    </tr>
    <tr>
      <td>$212,001 – $499,999</td>
      <td>$424,001 – $749,999</td>
      <td>+$460.60</td>
      <td><strong>$670.00</strong></td>
    </tr>
    <tr>
      <td>$500,000 or more</td>
      <td>$750,000 or more</td>
      <td>+$502.40</td>
      <td><strong>$711.80</strong></td>
    </tr>
  </tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Part D IRMAA surcharges also apply at these same MAGI tiers in 2027 (+$15.40 to +$99.90/month). Use our <a href="/calculators/medicare-cost" class="underline hover:text-amber-600">Medicare Cost &amp; IRMAA Calculator</a> to check your 2027 bracket.</p>

<h2>Part A Premiums for People Without 40 Quarters</h2>
<p>Most people pay $0 for Part A because they or a spouse paid Medicare payroll taxes for at least 40 quarters (10 years). For 2027, beneficiaries with 30–39 quarters pay <strong>$328/month</strong>, while those with fewer than 30 quarters pay the full <strong>$597/month</strong> Part A premium.</p>

<h2>Avoiding the Lifetime Late Enrollment Penalty</h2>
<p>If you miss an enrollment deadline and do not qualify for a Special Enrollment Period or another exception, you may owe a late enrollment penalty. Rules depend on the type of coverage and the circumstances:</p>
<ul>
  <li><strong>Part B:</strong> The penalty is generally 10% for each full 12-month period you could have had Part B but did not, and usually applies for as long as you have Part B. A Special Enrollment Period may be available if you had qualifying group health coverage based on current employment.</li>
  <li><strong>Part D:</strong> You may owe a penalty if you go 63 or more consecutive days without Part D or other creditable prescription drug coverage after your initial enrollment period. The penalty generally continues while you have Part D.</li>
</ul>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>What is the Medicare Part B premium in 2027?</h3>
<p>The 2027 standard Medicare Part B monthly premium is $209.40, up $6.50 from $202.90 in 2026. The annual Part B deductible is $292.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">CMS — 2027 Medicare Parts A &amp; B Fact Sheet</a></p>

<h3>Are Medicare Part B premiums deducted automatically from Social Security?</h3>
<p>Usually. If you receive Social Security benefits, your Part B premium is generally deducted from your payment. Some people who have not yet claimed Social Security are billed directly by Medicare instead.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.medicare.gov/basics/costs/medicare-costs" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Medicare.gov — Medicare Costs</a></p>

<h3>What is the Medicare 'Hold Harmless' provision?</h3>
<p>The hold harmless provision protects most Social Security beneficiaries from a decrease in their net monthly check when the standard Part B premium rises. With the 3.6% 2027 Social Security COLA (~$75 average increase) far exceeding the $6.50 Part B premium increase, nearly all retirees will see a net check increase in 2027. Note that people paying IRMAA or those not having Part B deducted from Social Security do not qualify for hold-harmless protection.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.medicare.gov/basics/costs/medicare-costs" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Medicare.gov — Medicare Costs</a></p>`
  },
  {
    slug: "historical-social-security-cola-increases",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "See how a 3.6% COLA changes your benefit estimate.",
      },
    ],
    title: "Social Security COLA History: Every Year Since 1975 (1975–2027)",
    metaTitle: "Social Security COLA History: Every Year (1975–2027)",
    metaDescription: "Every Social Security COLA since 1975 in one table, from 14.3% in 1980 and the 8.7% recent high to 3.6% for 2027, with long-run and 10-year averages.",
    excerpt: "Analyze every Social Security COLA since 1975, from 0% lows and the 8.7% recent high (2023) to the 14.3% all-time peak (1980) and 3.6% in 2027.",
    image: "/images/articles/historical-social-security-cola-increases.webp",
    imageAlt: "A timeline of varied annual benefit adjustments illustrates Social Security COLA history since 1975.",
    category: "COLA Updates",
    author: "Amine Saadi",
    date: "2026-07-14",
    lastUpdated: "2026-12-12",
    readTime: "5 min read",
    featured: false,
    content: `<p><strong>10-year average (2018–2027):</strong> The annual COLAs first paid in January over the past decade average about 3.4%: (2.0 + 2.8 + 1.6 + 1.3 + 5.9 + 8.7 + 3.2 + 2.5 + 2.8 + 3.6) ÷ 10 = 34.4 ÷ 10 = 3.44%. Note that the table below labels each increase by the year it is paid in January, while SSA's official series labels adjustments by their effective December year.</p>

<p>Looking closely at <strong>historical COLA rates</strong> provides vital context for anyone mapping out long-term retirement security. Over the past decade, cost-of-living adjustments have moved from 0% lows in 2016 to a 40-year peak of 8.7% in 2023, before settling at 3.6% for 2027.</p>

<p>Understanding this <strong>Social Security COLA history</strong> helps current and future beneficiaries separate short-term inflation spikes from long-term purchasing power trends.</p>

<p class="text-sm font-semibold bg-slate-50 p-3 rounded-lg border-l-4 border-blue-600 my-4">Use our <a href="/calculators/break-even" class="text-blue-600 underline hover:text-blue-800">Break-Even Analysis</a> to compare how age-based claiming decisions affect lifetime income under different COLA scenarios.</p>

<h2>The 10-Year Record: Analyzing Past COLA Increases</h2>
<p>The last ten years of adjustments highlight two distinct economic eras: a period of low inflation followed by a post-pandemic surge. In 2016 (effective Dec 2015), beneficiaries saw a 0.0% adjustment due to falling fuel prices, followed by 0.3% in 2017. Conversely, in 2023 (effective Dec 2022), sharp inflation triggered an 8.7% cost-of-living adjustment—the highest since 1981's 11.2% and 1980's all-time automatic-formula high of 14.3%.</p>

<h2>Complete SSA COLA History (Effective Year)</h2>
<p>SSA's year labels identify when each COLA took effect. This table includes every adjustment in the official SSA series from 1975 through 2026 (paid January 2027).</p>

<table>
  <thead>
    <tr>
      <th>SSA year (effective)</th>
      <th>COLA</th>
      <th>Benefits first paid</th>
    </tr>
  </thead>
  <tbody>
    ${colaHistoryRows}
  </tbody>
</table>
<p>SSA labels each COLA by the year it took effect. COLAs from 1975 through 1982 took effect with June benefits; from 1983 they take effect with December benefits, received in January of the next year, so SSA's 2026 row (3.6%) is the increase paid from January 2027. SSA lists the December 1999 COLA as 2.5% (originally 2.4%, changed by P.L. 106-554). <a href="https://www.ssa.gov/oact/COLA/colaseries.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Source: SSA COLA series</a>.</p>

<h2>Recent COLAs (First Paid in January, 2018–2027)</h2>
<p>This summary uses the year benefits were first paid in January, matching the 10-year average calculation above.</p>
<table>
  <thead>
    <tr>
      <th>Year first paid (January)</th>
      <th>COLA</th>
      <th>Effective period &amp; SSA average note</th>
    </tr>
  </thead>
  <tbody>
    ${recentColaRows}
  </tbody>
</table>

<h2>What Past COLA Increases Teach Us About the Future</h2>
<p>The overarching lesson from <strong>past COLA increases</strong> is that the underlying calculation system reacts strictly to backward-looking data. Because COLA measures only the third quarter (Q3) CPI-W inflation metrics of the previous year, checks can lag behind rapid price spikes in spring or summer—making an independent cash reserve helpful for absorbing unexpected expenses.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>What is the long-term historical average for Social Security COLA?</h3>
<p>Since the federal government introduced automatic adjustments in 1975, the long-term historical average rate across all 52 adjustments sits at approximately 3.7%. High inflation in the late 1970s and early 1980s raises that long-run average compared with the 3.4% average over the last ten years.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/colaseries.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Cost-of-Living Adjustments (COLA history)</a></p>

<h3>Has the Social Security COLA ever been 0% in recent history?</h3>
<p>SSA lists 0% COLAs for effective years 2009, 2010 and 2015. Under the year-first-paid-in-January convention, those increases were paid in 2010, 2011 and 2016, respectively.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/colaseries.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Cost-of-Living Adjustments (COLA history)</a></p>

<h3>What was the highest Social Security COLA ever approved?</h3>
<p>The highest COLA since automatic adjustments began in 1975 was 14.3%. SSA lists it under 1980, and it took effect with June 1980 benefits, because COLAs from 1975 through 1982 were effective in June. Like every COLA since 1975, it was set by the CPI-W formula, not by a separate vote of Congress.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/colaseries.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Cost-of-Living Adjustments (COLA history)</a></p>`
  },
  {
    slug: "does-ssdi-have-an-asset-limit",
    title: "SSDI Asset Limits (2026–2027): Why Your Savings and House Are Safe",
    metaTitle: "SSDI Asset Limit: 2026–2027 Rules for Savings & Homes",
    metaDescription: "Does SSDI have an asset limit? No. Learn why your savings, home, and 401(k) do not disqualify you from SSDI, plus 2026 and 2027 SGA earnings rules.",
    excerpt: "SSDI has NO asset limit. Discover why you can own a home, have savings, and still qualify if you meet the 2026–2027 SGA work-earnings rules.",
    image: "/images/articles/does-ssdi-have-an-asset-limit.webp",
    imageAlt: "A home and protected savings jar illustrate how SSDI eligibility differs from asset-tested programs.",
    category: "Disability",
    author: "Amine Saadi",
    date: "2026-07-15",
    lastUpdated: "2026-12-12",
    readTime: "5 min read",
    featured: false,
    content: `<p><strong>No — Social Security Disability Insurance (SSDI) has no asset limit, no resource limit, and no savings cap of any kind.</strong> You can have money in the bank, own stocks, own property, or hold retirement accounts, and none of those assets affect your SSDI eligibility. Confusion almost always comes from mixing up SSDI with Supplemental Security Income (SSI), a separate needs-based program with strict wealth restrictions.</p>

<h2>Why SSDI Has No Asset Limit</h2>
<p>SSDI is an <strong>insurance</strong> program, not a needs-based assistance program. You — and your employer — paid into it through FICA payroll taxes during your working years. Because eligibility is earned through payroll tax contributions, SSA evaluates your <strong>work history</strong> and <strong>medical condition</strong>, not your net worth or passive investment income.</p>

<h2>What Actually Determines SSDI Eligibility (2026–2027 Rules)</h2>
<p>Since assets are irrelevant for SSDI, the Social Security Administration (SSA) evaluates three core factors:</p>

<table>
  <thead>
    <tr>
      <th>Factor</th>
      <th>What It Measures</th>
      <th>2026 / 2027 Limits</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Work Credits</strong></td>
      <td>Covered payroll tax contributions (up to 4 credits/year; requirement depends on age)</td>
      <td>$1,890/credit (2026) · <strong>$1,970/credit (2027)</strong></td>
    </tr>
    <tr>
      <td><strong>Medical Disability Test</strong></td>
      <td>A severe impairment preventing substantial work for 12+ months or expected to result in death</td>
      <td>Based on medical evidence</td>
    </tr>
    <tr>
      <td><strong>Substantial Gainful Activity (SGA)</strong></td>
      <td>Active monthly <em>earned income</em> from working, not savings or passive investment income</td>
      <td>2026: $1,690/mo ($2,830 blind)<br><strong>2027: $1,770/mo ($2,950 blind)</strong></td>
    </tr>
  </tbody>
</table>

<p>Notice that even the SGA earnings test only looks at money you actively earn from working each month — it does not look at bank balances, investment portfolios, dividends, or real estate you own.</p>

<h2>SSDI vs. SSI: Where the Asset Limit Confusion Comes From</h2>
<p>The confusion almost always comes from mixing up SSDI with SSI, a separate federal program administered by the SSA. SSI is funded by general federal tax revenue rather than FICA and exists specifically for low-income individuals — so it enforces strict asset caps.</p>

<table>
  <thead>
    <tr>
      <th></th>
      <th>SSDI</th>
      <th>SSI</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Asset / Resource Limit</strong></td>
      <td>None</td>
      <td>$2,000 (individual) / $3,000 (couple)</td>
    </tr>
    <tr>
      <td><strong>Funding Source</strong></td>
      <td>FICA payroll taxes</td>
      <td>General federal tax revenue</td>
    </tr>
    <tr>
      <td><strong>Work History Required</strong></td>
      <td>Yes, sufficient work credits</td>
      <td>No work history required</td>
    </tr>
  </tbody>
</table>

<p>If you have significant savings, own your home outright, or hold a retirement account, you can still qualify for SSDI as long as you meet the work credit and medical disability requirements. It is entirely possible to be ineligible for SSI due to excess assets while still fully qualifying for SSDI.</p>

<h2>Can You Work While Receiving SSDI?</h2>
<p>You can test working in limited capacity, but active <em>earned income</em> — not assets — is governed by SGA limits ($1,690/month non-blind in 2026; <strong>$1,770/month in 2027</strong>). The SSA also provides a <strong>Trial Work Period</strong> allowing recipients to test their ability to work for up to 9 months without losing benefits regardless of earnings; a Trial Work Period month is triggered at <strong>$1,210/month in 2026</strong> and <strong>$1,270/month in 2027</strong>.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>Can I own a house and still qualify for SSDI?</h3>
<p>Yes. There is no restriction on home ownership, home equity, or any other real estate you own when applying for or receiving SSDI benefits, since the program has no asset limit of any kind.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/redbook/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — The Red Book (Work Incentives)</a></p>

<h3>Will an inheritance or lottery winnings affect my SSDI?</h3>
<p>No. Since SSDI has no asset or resource limit, a lump sum such as an inheritance, gift, or lottery winnings does not affect your SSDI eligibility or monthly benefit amount, unlike SSI where such a windfall could disqualify you.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/redbook/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — The Red Book (Work Incentives)</a></p>

<h3>Does my spouse's income or assets affect my SSDI eligibility?</h3>
<p>No. Because SSDI eligibility is based on your own individual work record and medical condition, your spouse's income, assets, or employment status has no bearing on your SSDI eligibility or benefit amount.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/disability/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Disability Benefits</a></p>`
  },
  {
    slug: "social-security-age-62-vs-67-vs-70",
    relatedTools: [
      {
        href: "/calculators/break-even",
        label: "Social Security Break-Even Calculator",
        description: "Compare estimated benefit totals at different claiming ages.",
      },
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate monthly benefits using your earnings and claiming age.",
      },
    ],
    title: "Social Security 62 vs. 67 vs. 70: Monthly Benefit Comparison",
    metaTitle: "Claim at 62, 67 or 70? Benefits and Break-Even Ages",
    metaDescription: "Compare Social Security benefits at 62, FRA 67, and 70, with clearly labeled break-even assumptions for COLA and discounting.",
    primaryKeyword: "social security age 62 67 70 comparison",
    secondaryKeywords: ["early claiming reduction percentage", "delayed retirement credit bonus", "monthly benefit amount by age", "full retirement age benefit percentage"],
    searchIntent: "Compare Social Security monthly benefits at different claiming ages to determine the best claiming strategy.",
    excerpt: "Compare how claiming at 62, FRA 67, or 70 changes a Social Security benefit, and see how COLA and discount-rate assumptions affect break-even timing.",
    image: "/images/articles/social-security-age-62-vs-67-vs-70.webp",
    imageAlt: "Three age markers compare Social Security claiming at 62, full retirement age 67, and 70.",
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-07-16",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    content: `<p>Choosing when to claim Social Security changes the monthly amount paid on the same earnings record. For a person whose full retirement age (FRA) is 67, claiming at 62 pays 70% of the primary insurance amount (PIA), claiming at 67 pays 100%, and claiming at 70 pays 124%. These percentages are set by birth year, not by calendar year; the dollar example below is illustrative, not an official benefit quote.</p>

<div class="my-4 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-slate-800">
<strong>Terminology update (Public Law 119-144):</strong> Signed on November 20, 2026, the Claiming Age Clarity Act requires SSA to replace its labels by November 20, 2027—calling age 62 the <em>minimum monthly benefit age</em>, FRA (67) the <em>standard monthly benefit age</em>, and age 70 the <em>maximum monthly benefit age</em>. The actual ages, percentages, and dollar rules do not change.
</div>

<h2>Your Full Retirement Age (FRA) Is the Baseline for Everything</h2>
<p>Every benefit calculation starts from your <strong>Primary Insurance Amount (PIA)</strong> — the benefit you are entitled to at 100% if you claim exactly at your Full Retirement Age (FRA). For anyone born in 1960 or later, the FRA is fixed at <strong>age 67</strong>. Claiming before this age triggers a permanent reduction; claiming after it triggers a permanent increase. Neither adjustment is temporary — whichever percentage you lock in at your claiming age stays with you for life, aside from annual COLA increases.</p>

<h2>Age 62: The Early Claiming Penalty</h2>
<p>Age 62 is the earliest possible age to claim retirement benefits, but it comes with the steepest reduction the system allows. If your FRA is 67, claiming at 62 locks in a permanent <strong>30% reduction</strong> from your full PIA — for the rest of your life.</p>
<p>The reduction is not a flat 30% split evenly across the 60 months of early claiming. The SSA applies a steeper penalty for the first 36 months and a smaller one for any additional months beyond that, but the end result at exactly age 62 is consistently a 30% cut for anyone with an FRA of 67.</p>

<h2>Age 67 (FRA): The 100% Baseline</h2>
<p>Claiming exactly at your Full Retirement Age means you receive 100% of your calculated Primary Insurance Amount — no reduction, no bonus. This is the reference point every other claiming age is measured against.</p>

<h2>Age 70: Maximum Delayed Retirement Credits</h2>
<p>For every year you delay claiming past your FRA, up to age 70, the SSA adds <strong>8% per year</strong> in Delayed Retirement Credits — roughly two-thirds of 1% per month. Waiting the full three years from 67 to 70 results in a permanent <strong>124% of your PIA</strong>. Credits stop accumulating entirely at age 70; there is no additional financial benefit to delaying any further.</p>

<h2>Side-by-Side: The Dollar Impact</h2>
<p>Below is a direct comparison using a hypothetical $2,000 PIA (the amount owed at exact FRA):</p>

<table>
  <thead>
    <tr>
      <th>Claiming Age</th>
      <th>Percentage of PIA</th>
      <th>Monthly Benefit</th>
      <th>vs. Claiming at 70</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Age 62</strong></td>
      <td>70%</td>
      <td>$1,400 / month</td>
      <td>−$1,080 / month less</td>
    </tr>
    <tr>
      <td><strong>Age 67 (FRA)</strong></td>
      <td>100%</td>
      <td>$2,000 / month</td>
      <td>−$480 / month less</td>
    </tr>
    <tr>
      <td><strong>Age 70</strong></td>
      <td>124%</td>
      <td>$2,480 / month</td>
      <td>Baseline maximum</td>
    </tr>
  </tbody>
</table>

<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/agereduction.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Effect of Early or Late Retirement on Benefits</a></p>

<h2>Cumulative Benefit Illustration by Age</h2>
<p>For the same hypothetical $2,000 PIA and FRA 67, the following totals assume a constant monthly payment with no COLA, investment return, taxes, or discounting. They are arithmetic illustrations, not official benefit estimates.</p>
<table>
  <thead>
    <tr><th>Claiming age</th><th>Total by age 75</th><th>Total by age 80</th><th>Total by age 85</th></tr>
  </thead>
  <tbody>
    <tr><td>62 ($1,400/month)</td><td>$218,400</td><td>$302,400</td><td>$386,400</td></tr>
    <tr><td>67 ($2,000/month)</td><td>$192,000</td><td>$312,000</td><td>$432,000</td></tr>
    <tr><td>70 ($2,480/month)</td><td>$148,800</td><td>$297,600</td><td>$446,400</td></tr>
  </tbody>
</table>

<h2>Break-Even Results and Assumptions</h2>
<p>For a dollar illustration with a hypothetical $2,000 PIA and FRA 67, the monthly amounts are $1,400 at 62, $2,000 at 67, and $2,480 at 70. The 62-versus-67 comparison starts with five years of $1,400 payments, or $84,000, then compares that head start with the $600 monthly difference. With no COLA and no investment return or discounting, the cumulative totals cross at 78 years and 8 months.</p>
<p>The percentage reductions are based on birth year and do not change year to year. The assumptions below describe the example only; your own PIA and claiming dates may produce different dollar amounts and crossover timing.</p>

<table>
  <thead>
    <tr>
      <th>Scenario</th>
      <th>62 vs. 67 crossover</th>
      <th>Assumptions</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>No-COLA baseline</td>
      <td>78 years, 8 months</td>
      <td>$2,000 hypothetical PIA; FRA 67; no COLA, investment return, or discounting</td>
    </tr>
    <tr>
      <td>COLA-adjusted example</td>
      <td>About 76 years, 8 months</td>
      <td>2.5% annual COLA applied to both options; no discount rate</td>
    </tr>
    <tr>
      <td>COLA plus discounting</td>
      <td>About 79 years</td>
      <td>2.5% annual COLA and a 3% discount rate</td>
    </tr>
  </tbody>
</table>
<p>For the same FRA 67 and $2,000 hypothetical PIA, the no-COLA monthly model crosses at 82 years and 6 months for age 67 versus 70. For age 62 versus 70, continuous arithmetic reaches equality at about 80 years and 4 months; a month-by-month payment model first crosses at 80 years and 5 months. The one-month difference is a rounding convention, not a different claiming-age rule.</p>
<p>These are cumulative-payment comparisons, not predictions of which choice will be best for an individual. They do not model taxes, survivor benefits, earnings after claiming, or personal investment behavior.</p>

<h2>What This Means Over a Lifetime</h2>
<p>A break-even point is only one part of a claiming decision. Someone who lives beyond the crossover receives more cumulative payments under the later-claiming option in this simplified model, while claiming earlier provides payments sooner. The result changes when the underlying benefit, COLA treatment, or discount rate changes.</p>
<ul>
  <li><strong>More years of checks, but each check is smaller.</strong> In the FRA-67 example, claiming at 62 starts 60 months before FRA and 96 months before age 70.</li>
  <li><strong>Break-even depends on the assumptions.</strong> The no-COLA age-62-versus-67 example crosses at 78 years and 8 months; the labeled COLA scenarios above produce different results.</li>
  <li><strong>Survivor benefits are affected too.</strong> A higher benefit locked in by delaying can also mean a larger survivor benefit for a spouse after your death.</li>
</ul>

<h2>Factors That Should Influence Your Decision</h2>
<p>The math above is a starting point, not a complete answer. Your personal circumstances matter just as much:</p>
<ul>
  <li><strong>Health and family longevity history</strong></li>
  <li><strong>Whether you need income immediately due to job loss or health issues</strong></li>
  <li><strong>Other retirement income sources (401(k), pension, spouse's benefit)</strong></li>
  <li><strong>Tax bracket implications of a larger benefit later in life</strong></li>
</ul>
<p>If you keep working while collecting before FRA, also check the retirement earnings test ($24,480 in 2026; $25,560 in 2027). Any withholding under that test is a separate rule from the permanent early-claim reduction described above. Use the <a href="/calculators/earnings-test" class="underline hover:text-amber-600">Earnings Test Calculator</a> and confirm current rules with SSA.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>What is the penalty for taking Social Security at 62?</h3>
<p>For anyone with a Full Retirement Age of 67, claiming at 62 results in a permanent 30% reduction from your full Primary Insurance Amount. This reduction applies for the rest of your life and does not reset once you reach FRA.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/agereduction.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Effect of Early or Late Retirement on Benefits</a></p>

<h3>How much more do you get from Social Security if you wait until 70?</h3>
<p>Waiting until age 70 instead of your Full Retirement Age of 67 adds 24% to your benefit through Delayed Retirement Credits, for a total of 124% of your Primary Insurance Amount. Compared to claiming at 62, waiting until 70 results in a benefit that is roughly 77% higher in dollar terms.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/delayret.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Delayed Retirement Credits</a></p>

<h3>Do the claiming percentages change from year to year?</h3>
<p>No. The reduction and delayed-credit percentages depend on your birth year and claiming age, not the calendar year in which you read this guide. Dollar examples are illustrations using the stated PIA and assumptions; they are not official estimates of an individual benefit.</p>

<h3>Is it better to take Social Security early or wait?</h3>
<p>There is no universally correct answer according to the SSA. Waiting typically results in more total lifetime income if you live into your early-to-mid 80s or beyond, while claiming early can be the better financial choice if you have health concerns, urgent income needs, or a shorter expected lifespan. Individual circumstances should guide the decision, not the raw dollar comparison alone.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/agereduction.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Effect of Early or Late Retirement on Benefits</a></p>`
  },
  {
    slug: "how-to-apply-for-disability",
    title: "How to Apply for SSDI (2026–2027): Step-by-Step Approval Checklist",
    metaTitle: "SSDI Application Guide 2026–2027: Steps & Documents",
    metaDescription: "Learn how to apply for SSDI in 2026 and 2027, check work-credit and SGA income rules ($1,770 in 2027), gather medical records, and appeal denials.",
    excerpt: "Discover how to navigate 2026 and 2027 SGA rules, gather critical medical evidence, verify work credits, and apply online with streamlined SSA forms.",
    image: "/images/articles/how-to-apply-for-disability.webp",
    imageAlt: "A completed checklist and organized records illustrate the SSDI application process.",
    category: "Disability",
    author: "Amine Saadi",
    date: "2026-07-18",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    content: `<p>Applying for Social Security Disability Insurance (SSDI) requires careful preparation. The Social Security Administration (SSA) maintains strict statutory criteria to evaluate medical conditions and work histories. Understanding the application workflow and current 2026–2027 income limits beforehand helps you submit a complete file.</p>

<h2>Step 1: Verify Your Basic Structural Eligibility</h2>
<p>Before gathering paperwork, ensure you meet the two foundational pillars of the SSDI program:</p>
<ul>
  <li><strong>The Work Credit Test:</strong> You must have enough recent work credits for SSDI. In 2026, 1 credit equals <strong>$1,890</strong> in covered earnings; in 2027, 1 credit equals <strong>$1,970</strong> (maximum 4 credits per year). The total number of credits required depends on your age when disability begins.</li>
  <li><strong>Substantial Gainful Activity (SGA):</strong> For <strong>2026</strong>, the monthly SGA limit is <strong>$1,690</strong> (non-blind) and <strong>$2,830</strong> (blind). For <strong>2027</strong>, the SGA limit rises to <strong>$1,770</strong> (non-blind) and <strong>$2,950</strong> (blind). Earnings above the applicable limit generally indicate substantial work, though SSA evaluates work activity under its rules and impairment-related deductions.</li>
</ul>

<h2>Step 2: Gather Information and Documents</h2>
<p>Prepare the information SSA requests about your identity, medical treatment, and work history. The exact documents needed depend on your circumstances:</p>
<table>
  <thead>
    <tr>
      <th>Document Category</th>
      <th>Examples to Prepare</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Personal Records</strong></td>
      <td>Social Security number, birth certificate, and proof of U.S. citizenship or lawful residency.</td>
    </tr>
    <tr>
      <td><strong>Medical Evidence</strong></td>
      <td>Detailed medical records, hospital discharge summaries, laboratory test results, clinician contact details, and a list of prescribed medications.</td>
    </tr>
    <tr>
      <td><strong>Employment History</strong></td>
      <td>W-2 forms or self-employment tax returns from the prior year, along with the work-history information SSA requests. Under current rules, SSA generally considers work from the five years before its disability determination as past relevant work.</td>
    </tr>
  </tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ecfr.gov/current/title-20/section-404.1565" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">eCFR — 20 CFR § 404.1565, Your Work Experience</a></p>

<h2>Step 3: Start Your Application</h2>
<p>You can apply online, by phone, or through a local field office appointment. Note that SSA expanded digital filing and removed wet-signature requirements on many disability and medical-release forms, speeding up online submission.</p>
<ol>
  <li><strong>Online Application:</strong> Submit your Adult Disability Report and SSDI claim directly through <a href="https://www.ssa.gov/applyfordisability/" target="_blank" rel="noopener noreferrer" class="underline">SSA.gov/applyfordisability</a>.</li>
  <li><strong>By Phone:</strong> Call SSA at 1-800-772-1213 (TTY 1-800-325-0778) to ask about applying by phone or scheduling an appointment.</li>
  <li><strong>Field Office:</strong> Contact your local Social Security field office to ask about applying in person and submitting original documents.</li>
</ol>

<h2>Crucial Tips to Minimize Application Denials</h2>
<p>Give SSA complete and accurate information about your medical treatment, daily limitations, and work history, and respond promptly to requests for records or consultative exams. Medical evidence should describe how your condition affects your ability to sustain work tasks; a diagnosis alone does not determine whether SSA will find you disabled.</p>
<p>If you are approaching your Full Retirement Age, remember that regular retirement benefits automatically replace SSDI payments at FRA. You can review full eligibility rules in our <a href="/guides/disability" class="underline hover:text-amber-600 font-bold">SSDI eligibility guide</a>.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>How long does it take for the SSA to make a disability decision?</h3>
<p>Processing times vary based on the claim, state Disability Determination Services (DDS) caseload, and how quickly SSA receives medical records. Check SSA.gov for current processing updates and respond promptly to requests.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/disability" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Disability Benefits</a></p>

<h3>What happens if my initial disability application is denied?</h3>
<p>If denied, you generally have 60 days from receiving the notice to file an appeal. The first appeal step is typically Reconsideration, followed by a hearing before an administrative law judge if needed. Follow the instructions and deadline in your notice.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/disability/appeal.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Appeal a Decision</a></p>`
  },
  {
    slug: "social-security-early-retirement-penalty-62",
    relatedTools: [
      {
        href: "/calculators/break-even",
        label: "Social Security Break-Even Calculator",
        description: "Compare estimated benefit totals at different claiming ages.",
      },
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate monthly benefits using your earnings and claiming age.",
      },
      {
        href: "/calculators/earnings-test",
        label: "Social Security Earnings Test Calculator",
        description: "Check how work wages affect early benefits before FRA.",
      },
    ],
    title: "Social Security Early Retirement Penalty: The Cost of Filing at 62",
    metaTitle: "Early Retirement Penalty at 62: 30% Benefit Cut",
    metaDescription: "Is claiming at 62 worth the permanent 30% cut? Compare break-even ages and review 2026 ($24,480) and 2027 ($25,560) earnings-test limits.",
    excerpt: "Filing for Social Security at 62 permanently reduces your check by up to 30%. Discover the math behind the penalty, 2026–2027 work limits, and how to find your break-even point.",
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-07-21",
    lastUpdated: "2026-12-12",
    readTime: "9 min read",
    featured: false,
    image: "/images/articles/social-security-early-retirement-penalty-62.webp",
    imageAlt: "An age-62 clock and a reduced benefit line illustrate the tradeoff of claiming early.",
    content: `<p>Filing for Social Security at 62 feels like a win — money in your pocket years before full retirement age. But that early start comes with a permanent trade-off that many retirees underestimate. Understanding the exact size of that trade-off before you file is the difference between a confident retirement and a costly surprise.</p>

<h2>What Is the Social Security Early Retirement Penalty?</h2>
<p class="bg-slate-50 p-4 border-l-4 border-amber-500 font-medium my-3">The Social Security early retirement penalty is a permanent reduction applied to your monthly check if you claim before your Full Retirement Age (FRA). Claiming at age 62 reduces your benefit by up to 30% for life if your FRA is 67. <em>(Note: Under the Claiming Age Clarity Act signed November 20, 2026, SSA will gradually refer to age 62 as the "minimum monthly benefit age" by November 2027, though the reduction rules remain unchanged.)</em></p>

<p>For anyone born in 1960 or later, FRA is 67. This reduction isn't a temporary deduction; it resets your monthly benefit permanently to a lower baseline, which then grows only through annual Cost-of-Living Adjustments (COLA) — never returning to the full amount you would have received at FRA.</p>

<h2>How the Penalty Is Calculated: The SSA Formula</h2>
<p>The Social Security Administration reduces your Primary Insurance Amount (PIA) using a month-by-month formula, not a flat percentage per year:</p>
<ul>
  <li>For the <strong>first 36 months</strong> you claim early, your benefit is reduced by <strong>5/9 of 1%</strong> per month.</li>
  <li>For any <strong>additional months</strong> beyond 36, the reduction is a smaller <strong>5/12 of 1%</strong> per month.</li>
</ul>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/agereduction.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration – Retirement Age and Benefit Reduction</a></p>

<p>For someone with an FRA of 67 who claims at 62, that's 60 months early. The math breaks down as: 36 months × 5/9% = 20%, plus 24 months × 5/12% = 10%, for a total reduction of <strong>30%</strong>.</p>

<h2>Early Retirement Reduction Chart by Claiming Age (FRA 67)</h2>
<p>If your Full Retirement Age is 67 — which applies to everyone born in 1960 or later — here is exactly what percentage of your full benefit you receive at each claiming age:</p>

<table class="w-full border-collapse my-4">
  <thead>
    <tr class="bg-slate-100">
      <th class="border p-2 text-left">Claiming Age</th>
      <th class="border p-2 text-left">Months Before FRA</th>
      <th class="border p-2 text-left">Benefit Reduction</th>
      <th class="border p-2 text-left">% of Full Benefit Received</th>
    </tr>
  </thead>
  <tbody>
    <tr><td class="border p-2">62</td><td class="border p-2">60</td><td class="border p-2">-30.0%</td><td class="border p-2">70.0%</td></tr>
    <tr><td class="border p-2">63</td><td class="border p-2">48</td><td class="border p-2">-25.0%</td><td class="border p-2">75.0%</td></tr>
    <tr><td class="border p-2">64</td><td class="border p-2">36</td><td class="border p-2">-20.0%</td><td class="border p-2">80.0%</td></tr>
    <tr><td class="border p-2">65</td><td class="border p-2">24</td><td class="border p-2">-13.3%</td><td class="border p-2">86.7%</td></tr>
    <tr><td class="border p-2">66</td><td class="border p-2">12</td><td class="border p-2">-6.7%</td><td class="border p-2">93.3%</td></tr>
    <tr><td class="border p-2">67 (FRA)</td><td class="border p-2">0</td><td class="border p-2">0%</td><td class="border p-2">100.0%</td></tr>
  </tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/1960.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration – Benefits Planner for Those Born in 1960 or Later</a></p>

<figure class="my-6 p-4 bg-slate-50 border border-slate-200 rounded-lg">
  <img src="/images/articles/social-security-early-retirement-claiming-ages.webp" alt="A comparison chart shows 70% of full benefits at 62, 100% at full retirement age 67, and 124% at age 70." width="1200" height="675" sizes="(max-width: 768px) 100vw, 768px" loading="lazy" class="w-full h-auto rounded-lg mb-2" />
  <figcaption class="text-sm text-slate-600 font-medium">
    <strong>Infographic Breakdown:</strong> Monthly checks scale from 70% of full benefits at age 62 up to 100% at full retirement age 67, and up to 124% by delaying until age 70.
  </figcaption>
</figure>
<p>Want to see your own numbers instead of the average example above? Run your actual earnings history through our <a href="/calculators/benefits-estimator" class="underline text-amber-700 font-bold">Benefits Estimator</a> to get a personalized projection at every claiming age.</p>

<h2>A Real Dollar Example: $2,000 Full Benefit</h2>
<p>Suppose your PIA at FRA (67) is $2,000 per month:</p>
<ul>
  <li><strong>Claim at 62:</strong> You receive $1,400/month — a loss of $600/month, or $7,200/year, for life.</li>
  <li><strong>Claim at 67 (FRA):</strong> You receive the full $2,000/month.</li>
  <li><strong>Claim at 70:</strong> You receive $2,480/month, thanks to delayed retirement credits of 8% per year between FRA and 70.</li>
</ul>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/delayret.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration – Delayed Retirement Credits</a></p>

<p>To see exactly when the higher monthly checks from waiting overtake the head start from claiming early, try our <a href="/calculators/break-even" class="underline text-amber-700 font-bold">Break-Even Calculator</a>.</p>

<h2>Working at 62: The 2026 &amp; 2027 Earnings Test Limits</h2>
<p>If you claim at 62 and keep working, the Retirement Earnings Test also applies until you reach Full Retirement Age. For beneficiaries under FRA for the entire calendar year, SSA temporarily withholds <strong>$1 in benefits for every $2</strong> earned above <strong>$24,480 in 2026</strong> or <strong>$25,560 in 2027</strong>. In the calendar year you reach FRA, the limit is higher (<strong>$65,160 in 2026</strong>; <strong>$67,920 in 2027</strong>), with $1 withheld per $3 over the cap. Check your impact with our <a href="/calculators/earnings-test" class="underline text-amber-700 font-bold">Earnings Test Calculator</a>.</p>

<h2>Is the Penalty Ever Reversed?</h2>
<p>No — the reduction is permanent once you start receiving retirement benefits, and it does not reset when you reach FRA. The only partial exception involves the Retirement Earnings Test: if you claim early and have checks withheld due to work income above the annual limit, SSA recalculates your monthly amount at FRA to credit back the withheld months. This raises your check slightly, but does not erase the early-claiming reduction for months you actually received payments.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/whileworking.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration – Receiving Benefits While Working</a></p>

<blockquote class="border-l-4 border-amber-500 pl-4 italic my-4">
  "If you start receiving benefits early, your benefits will be reduced a small percentage for each month before your full retirement age." — Social Security Administration
</blockquote>

<h2>Does the Penalty Apply to Spousal Benefits Too?</h2>
<p>Yes, and the reduction schedule is steeper. A spousal benefit claimed at 62 (with an FRA of 67) can be reduced by up to 35% (paying 32.5% of the worker's PIA instead of 50%), compared to the 30% maximum reduction on your own retirement benefit.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/quickcalc/spouse.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration – Spouse's Benefit Calculator</a></p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>How much do I lose if I claim Social Security at 62 instead of 67?</h3>
<p>You lose 30% of your Primary Insurance Amount permanently if your Full Retirement Age is 67. For a $2,000 full benefit, that means receiving $1,400 per month instead — a $600 monthly, or $7,200 annual reduction for life.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/1960.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA.gov</a></p>

<h3>Does the early retirement penalty ever go away?</h3>
<p>No. The reduction is locked in for life once you begin collecting retirement benefits. It does not increase back to 100% when you reach full retirement age; it only rises over time through annual COLA increases.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/agereduction.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA.gov</a></p>

<h3>What's the break-even age for claiming Social Security early?</h3>
<p>Without COLAs, claiming at 62 versus 67 breaks even at about 78 years and 8 months, and 67 versus 70 at about 82 years and 6 months. See our <a href="/blog/social-security-age-62-vs-67-vs-70">62 vs. 67 vs. 70 comparison</a> for the assumptions.</p>

<h3>Can I undo my decision if I claimed at 62 and regret it?</h3>
<p>You have a one-time option to withdraw your application within 12 months of approval, provided you repay all benefits received. After 12 months, the only way to increase your monthly amount is to suspend benefits once you reach FRA and earn delayed retirement credits until age 70.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/withdrawal.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration – Withdrawing Your Application</a></p>`
  },
  {
    slug: "supplemental-security-income",
    relatedTools: [
      {
        href: "/blog/how-to-apply-for-supplemental-security-income",
        label: "How to Apply for Supplemental Security Income",
        description: "Review SSI application steps and what to prepare.",
      },
      {
        href: "/calculators/office-locator",
        label: "Social Security Office Visit Guide",
        description: "Find an SSA office and prepare for an in-person visit.",
      },
    ],
    title: "SSI Eligibility & Asset Limits (2026–2027): How to Pass the $2,000 Test",
    metaTitle: "SSI Asset Limit & Eligibility Rules (2026–2027)",
    metaDescription: "Learn SSI eligibility rules, the $2,000 individual / $3,000 couple asset limit, excluded resources, and 2026 ($994) vs. 2027 ($1,029) federal payment rates.",
    excerpt: "SSI is a needs-based program with strict wealth limits. Discover the $2,000/$3,000 resource rules, income exclusions, and 2026–2027 monthly payment rates.",
    category: "SSI",
    author: "Amine Saadi",
    date: "2026-07-21",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    image: "/images/articles/supplemental-security-income.webp",
    imageAlt: "A resource jar and eligibility checklist illustrate SSI's income and asset rules.",
    content: `<p>Supplemental Security Income (SSI) is a federal benefit program administered by the Social Security Administration (SSA). It provides monthly financial assistance to eligible people with limited income and resources who are age 65 or older, blind, or have a qualifying disability. Understanding the income rules, resource limits, and 2026–2027 payment rates can help you determine whether you may qualify.</p>

<h2>What Is Supplemental Security Income (SSI)?</h2>

<p>Supplemental Security Income (SSI) is a needs-based federal program that pays monthly benefits to eligible older adults, blind individuals, and people with disabilities who have limited income and financial resources. Unlike Social Security retirement benefits, SSI is not based on your work history.</p>

<h3>How SSI Differs From Social Security Retirement Benefits</h3>
<ul>
<li>SSI is based on financial need rather than payroll taxes.</li>
<li>No minimum work history is required.</li>
<li>Benefits are funded through general federal revenues.</li>
<li>Many recipients also qualify for Medicaid depending on state rules.</li>
</ul>

<blockquote class="border-l-4 border-amber-500 pl-4 italic my-6">
"Supplemental Security Income (SSI) pays monthly benefits to adults and children with a disability or blindness who have income and resources below specific financial limits. SSI also pays benefits to people age 65 and older without disabilities who meet the financial qualifications."
<footer class="mt-2 font-semibold">— Social Security Administration</footer>
</blockquote>

<h2>Who Qualifies for Supplemental Security Income?</h2>

<p>You may qualify for SSI if you meet all applicable federal eligibility requirements:</p>
<ul>
<li>Age 65 or older, or blind under SSA rules, or have a qualifying disability expected to last at least 12 months or result in death.</li>
<li>Have limited countable income and limited financial resources ($2,000 individual / $3,000 couple).</li>
<li>Meet U.S. citizenship or qualifying non-citizen requirements and reside in the United States or Northern Mariana Islands.</li>
</ul>

<h3>Resource Limits</h3>
<p>Resources generally include cash, bank accounts, stocks, bonds, and certain property. The resource limits are not indexed for inflation and remain unchanged in 2026 and 2027:</p>

<table class="min-w-full border border-slate-300 my-6">
<thead>
<tr>
<th class="border p-3 text-left">Category</th>
<th class="border p-3 text-left">Federal Rule</th>
</tr>
</thead>
<tbody>
<tr>
<td class="border p-3">Individual resource limit</td>
<td class="border p-3">$2,000</td>
</tr>
<tr>
<td class="border p-3">Couple resource limit</td>
<td class="border p-3">$3,000</td>
</tr>
<tr>
<td class="border p-3">Primary residence</td>
<td class="border p-3">Generally excluded</td>
</tr>
<tr>
<td class="border p-3">One vehicle</td>
<td class="border p-3">Excluded if used for transportation</td>
</tr>
</tbody>
</table>

<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/ssi/text-resources-ussi.htm" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration</a></p>

<h2>SSI Eligibility Process at a Glance</h2>
<img src="/images/articles/ssi-application-lifecycle.webp" alt="A six-step SSI process moves from eligibility and financial screening through application, review, and notice." width="1200" height="675" sizes="(max-width: 768px) 100vw, 768px" loading="lazy" decoding="async" class="my-6 mx-auto max-w-full h-auto">

<h2>How Much Does SSI Pay in 2026 and 2027?</h2>
<p>The federal benefit rate is updated annually based on the Cost-of-Living Adjustment (COLA). For 2027, SSA increased SSI by 3.6% to <strong>$1,029/month</strong> for an individual and <strong>$1,544/month</strong> for an eligible couple (beginning December 31, 2026). See <a href="/blog/ssi-payment-amounts-2027">SSI payment amounts in 2027</a> for full calculation examples and payment dates.</p>

<table class="min-w-full border border-slate-300 my-6">
<thead>
<tr>
<th class="border p-3">Benefit Type</th>
<th class="border p-3">2026 Amount</th>
<th class="border p-3">2027 Amount</th>
</tr>
</thead>
<tbody>
<tr>
<td class="border p-3">Individual Federal Benefit Rate</td>
<td class="border p-3">$994 per month</td>
<td class="border p-3"><strong>$1,029 per month</strong></td>
</tr>
<tr>
<td class="border p-3">Eligible Couple</td>
<td class="border p-3">$1,491 per month</td>
<td class="border p-3"><strong>$1,544 per month</strong></td>
</tr>
</tbody>
</table>

<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/cola/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration</a></p>

<h2>How Income Affects SSI Benefits</h2>
<p>SSI payments are reduced when countable income exceeds federal exclusions (the first $20 of most income, plus the first $65 and half of remaining earned income). Social Security retirement benefits, pensions, and unemployment compensation generally count as unearned income.</p>

<h2>How to Apply for Supplemental Security Income</h2>
<ol>
<li>Gather identification, proof of living arrangements, and bank/resource records.</li>
<li>Collect medical evidence if applying based on disability.</li>
<li>Contact SSA at 1-800-772-1213 or begin the process online if eligible (<a href="/blog/how-to-apply-for-supplemental-security-income">read our full SSI application checklist</a>).</li>
<li>Complete the required interview and respond promptly to SSA documentation requests.</li>
</ol>

<h2>Student Work Incentive</h2>
<p>SSI recipients under age 22 who regularly attend school may qualify for the Student Earned Income Exclusion: up to <strong>$2,410/month</strong> ($9,730/year) in 2026, rising to <strong>$2,500/month</strong> ($10,080/year) in 2027.</p>

<h2>SSI and Medicaid</h2>
<p>In most states, SSI recipients qualify for Medicaid automatically or through a streamlined process, though rules vary by state. SSI does not by itself make you eligible for Medicare.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>Is Supplemental Security Income the same as Social Security?</h3>
<p>No. SSI is a needs-based federal assistance program, while Social Security retirement and disability benefits are based on an individual's work and payroll tax contributions.</p>

<h3>Can I work while receiving SSI?</h3>
<p>Yes. Many recipients can work while receiving SSI, though earnings above exclusions reduce monthly payments according to SSA income-counting rules.</p>

<h3>Do SSI recipients automatically receive Medicare?</h3>
<p>No. SSI eligibility does not automatically qualify someone for Medicare. Many recipients qualify for Medicaid, although eligibility rules vary by state.</p>

<h3>Will SSI payment amounts increase every year?</h3>
<p>Federal benefit rates are adjusted whenever there is a positive Social Security COLA (such as 2.8% in 2026 and 3.6% in 2027). Resource limits ($2,000 / $3,000) do not increase with COLA.</p>`
  },
  
    {
    slug: "irs-tax-withholding-estimator-guide",
    relatedTools: [
      {
        href: "/calculators/tax-calculator",
        label: "Social Security Benefits Tax Calculator",
        description: "Estimate how much of your Social Security benefits may be taxable.",
      },
      {
        href: "/calculators/earnings-test",
        label: "Social Security Earnings Test Calculator",
        description: "Estimate how work income affects benefits before full retirement age.",
      },
    ],
    title: "IRS Tax Withholding (2026–2027): How to Avoid Retirement Tax Bills",
    metaTitle: "IRS Tax Withholding Estimator Guide (2026–2027)",
    metaDescription: "Learn how to use the IRS Tax Withholding Estimator for pensions and Social Security (Form W-4V), including the $6,000 senior bonus deduction.",
    excerpt: "Ensuring proper federal tax withholding from your Social Security and pension income prevents surprise April tax bills. Learn how Form W-4V and the 2026–2027 rules work.",
    category: "Tax & Income",
    author: "Amine Saadi",
    date: "2026-07-21",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    image: "/images/articles/irs-tax-withholding-estimator-guide.webp",
    imageAlt: "A tax form, calculator, and withholding sliders illustrate retirement tax planning.",
    content: `<p class="text-lg text-slate-700 leading-relaxed mb-6">Ensuring the proper amount of federal income tax is withheld from your wages, pension payments, or Social Security benefits is critical to maintaining financial stability. Underwithholding can result in unexpected tax liabilities and underpayment penalties, while overwithholding reduces your regular monthly take-home income.</p>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">What is the IRS Tax Withholding Estimator?</h2>

<p class="p-4 bg-amber-50 border-l-4 border-amber-600 text-slate-800 font-medium rounded-r-lg my-4">The <strong>IRS Tax Withholding Estimator</strong> is an official, interactive online tool provided by the Internal Revenue Service that helps taxpayers, wage earners, and retirees calculate their target federal income tax withholding to properly complete Form W-4 or Form W-4P.</p>

<p class="text-slate-700 leading-relaxed my-4">Whether you receive employment income, pension annuities, or taxable Social Security benefits, checking your tax withholding annually—especially after the 3.6% 2027 COLA increase or when claiming the $6,000 age-65+ senior bonus deduction (available for tax years 2025–2028, subject to MAGI phaseouts)—helps prevent end-of-year surprises. To estimate your potential tax exposure on retirement benefits, use our interactive <a href="/calculators/tax-calculator" class="underline text-amber-700 font-bold">Tax Calculator</a>.</p>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">Key Information Needed for the Withholding Estimator</h2>

<p class="text-slate-700 leading-relaxed mb-4">Before starting the online tool, gather recent financial documents to ensure accurate estimation results:</p>

<div class="overflow-x-auto my-6">
  <table class="w-full text-sm text-left border-collapse border border-slate-200">
    <thead class="bg-slate-100 text-slate-800 font-semibold">
      <tr>
        <th class="p-3 border border-slate-200">Income Source</th>
        <th class="p-3 border border-slate-200">Required Documents</th>
        <th class="p-3 border border-slate-200">Withholding Form Used</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 text-slate-700">
      <tr>
        <td class="p-3 border border-slate-200 font-medium">Wage Employment</td>
        <td class="p-3 border border-slate-200">Most recent paystub (showing year-to-date income and federal taxes withheld)</td>
        <td class="p-3 border border-slate-200">Form W-4</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200 font-medium">Pensions &amp; Annuities</td>
        <td class="p-3 border border-slate-200">Latest pension statement or Form 1099-R from prior tax year</td>
        <td class="p-3 border border-slate-200">Form W-4P</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200 font-medium">Social Security Benefits</td>
        <td class="p-3 border border-slate-200">Form SSA-1099 or my Social Security monthly benefit statement</td>
        <td class="p-3 border border-slate-200">Form W-4V / my Social Security Voluntary Withholding</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.irs.gov/individuals/tax-withholding-estimator" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Internal Revenue Service (IRS)</a></p>

<blockquote class="my-6 p-4 italic border-l-4 border-slate-800 bg-slate-100 text-slate-700 rounded-r-lg">
  "The IRS Tax Withholding Estimator is a free, easy-to-use tool that helps workers and retirees estimate the amount of federal income tax to withhold from their paychecks now for the taxes they will owe next year."
  <span class="block mt-2 font-bold not-italic text-sm text-slate-900">— Internal Revenue Service (IRS)</span>
</blockquote>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">How to Adjust Your Tax Withholding</h2>

<p class="text-slate-700 leading-relaxed mb-4">Once you complete the IRS Tax Withholding Estimator wizard, the tool provides specific figures to apply to Form W-4 or Form W-4P. For Social Security checks, you can start, change, or stop voluntary tax withholding directly online through your <em>my Social Security</em> account or by submitting Form W-4V at flat rates of 7%, 10%, 12%, or 22%.</p>

<p class="text-slate-700 leading-relaxed my-4">If you are working while receiving early retirement benefits, evaluate how your earned wages interact with annual limits using our <a href="/calculators/earnings-test" class="underline text-amber-700 font-bold">Earnings Test Calculator</a>.</p>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">Frequently Asked Questions (FAQ)</h2>

<h3 class="text-lg font-bold text-slate-800 mt-6 mb-2">Can I use the IRS Tax Withholding Estimator if I only receive Social Security?</h3>
<p class="text-slate-700 leading-relaxed mb-4">No. The IRS Tax Withholding Estimator requires at least one job, pension, or annuity that routinely withholds federal income taxes. If you only receive Social Security benefits, you can use your <em>my Social Security</em> account or submit Form W-4V directly to the SSA to request voluntary tax withholding at 7%, 10%, 12%, or 22%.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/manage-benefits/request-withhold-taxes" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration</a></p>

<h3 class="text-lg font-bold text-slate-800 mt-6 mb-2">Does using the Tax Withholding Estimator require sensitive personal data?</h3>
<p class="text-slate-700 leading-relaxed mb-4">No. The IRS Tax Withholding Estimator does not ask for your Social Security Number, bank account details, or home address.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.irs.gov/newsroom/irs-tax-withholding-estimator-helps-taxpayers-get-their-federal-withholding-right" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Internal Revenue Service (IRS)</a></p>

<h3 class="text-lg font-bold text-slate-800 mt-6 mb-2">When is the best time to check tax withholding?</h3>
<p class="text-slate-700 leading-relaxed mb-4">Check your withholding early in the tax year, after major life events (marriage, divorce, retirement), or whenever your COLA, IRA distributions, or senior deduction eligibility changes.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.irs.gov/individuals/tax-withholding-estimator-faqs" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Internal Revenue Service (IRS)</a></p>`
  },
  {
    slug: "social-security-delayed-retirement-credits",
    relatedTools: [
      {
        href: "/calculators/break-even",
        label: "Social Security Break-Even Calculator",
        description: "Compare estimated benefit totals at different claiming ages.",
      },
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate monthly benefits using your earnings and claiming age.",
      },
    ],
    title: "Social Security Delayed Retirement Credits (2026–2027 Guide)",
    metaTitle: "Social Security Delayed Credits: 8% Annual Increase",
    metaDescription: "Want a 24% to 32% permanent raise? Learn how delayed retirement credits add 8% to your check every year until age 70, pushing 2027 maximums to $5,358/mo.",
    excerpt: "Delaying your claim past FRA is the only guaranteed way to increase your check by 8% annually. Discover how 2027 maximums reach $5,358 per month at age 70.",
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-07-22",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    image: "/images/articles/social-security-delayed-retirement-credits.webp",
    imageAlt: "A rising benefit line and age-70 marker illustrate Social Security delayed retirement credits.",
    content: `<p>Waiting to claim Social Security is one of the few guaranteed ways to raise a retirement check for life. For every month you hold off past full retirement age, the Social Security Administration adds a delayed retirement credit to your benefit — and those credits keep accumulating until age 70.</p>

<h2>What Are Social Security Delayed Retirement Credits?</h2>
<p>Social Security delayed retirement credits are permanent increases the SSA adds to your monthly benefit for each month you delay claiming past full retirement age (FRA), up to age 70. The rate is 8% per year — two-thirds of 1% per month — for anyone born in 1943 or later. <em>(Note: Under Public Law 119-144, signed November 20, 2026, SSA will transition its terminology by November 2027 to call age 70 the "maximum monthly benefit age," though the 8% credit calculation remains unchanged.)</em></p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/delayret.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration</a></p>

<blockquote class="border-l-4 pl-4 italic my-4">"Your monthly benefit continues to increase" the longer you delay past full retirement age, according to the Social Security Administration.</blockquote>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/1943-delay.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Delayed Retirement, Born 1943–1954</a></p>

<h2>How the 8% Annual Increase Is Calculated</h2>
<p>The SSA credits two-thirds of 1% for every month you delay past full retirement age, which adds up to 8% for a full year. The credit stops accruing the month you turn 70 — there is no added benefit to waiting any longer than that.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/OP_Home/cfr20/404/404-0313.htm" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Code of Federal Regulations §404.313</a></p>

<p>For someone with a full retirement age of 67 (anyone born in 1960 or later), delaying three full years to age 70 raises the benefit to 124% of the primary insurance amount (PIA). For someone with an FRA of 66 (born 1943–1954), a four-year delay to age 70 raises the benefit to 132% of PIA.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/1960-delay.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Delayed Retirement, Born 1960</a></p>

<h2>Delayed Retirement Credit Chart by Birth Year</h2>
<p>The exact percentage increase available at age 70 depends on your full retirement age, which is set by your birth year:</p>

<table class="w-full border-collapse my-4">
<thead>
<tr class="bg-slate-100">
<th class="border p-2 text-left">Birth Year</th>
<th class="border p-2 text-left">Full Retirement Age</th>
<th class="border p-2 text-left">Annual Credit Rate</th>
<th class="border p-2 text-left">Benefit % at Age 70</th>
</tr>
</thead>
<tbody>
<tr><td class="border p-2">1943–1954</td><td class="border p-2">66</td><td class="border p-2">8%</td><td class="border p-2">132%</td></tr>
<tr><td class="border p-2">1955</td><td class="border p-2">66 and 2 months</td><td class="border p-2">8%</td><td class="border p-2">~130.7%</td></tr>
<tr><td class="border p-2">1956</td><td class="border p-2">66 and 4 months</td><td class="border p-2">8%</td><td class="border p-2">~129.3%</td></tr>
<tr><td class="border p-2">1957</td><td class="border p-2">66 and 6 months</td><td class="border p-2">8%</td><td class="border p-2">~128%</td></tr>
<tr><td class="border p-2">1958</td><td class="border p-2">66 and 8 months</td><td class="border p-2">8%</td><td class="border p-2">~126.7%</td></tr>
<tr><td class="border p-2">1959</td><td class="border p-2">66 and 10 months</td><td class="border p-2">8%</td><td class="border p-2">~125.3%</td></tr>
<tr><td class="border p-2">1960 and later</td><td class="border p-2">67</td><td class="border p-2">8%</td><td class="border p-2">124%</td></tr>
</tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/1943-delay.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration</a></p>

<p>Want to see this applied to your own earnings record? Run the numbers with our <a href="/calculators/retirement-age" class="underline text-amber-700 font-bold">Retirement Age Calculator</a>.</p>

<h2>Worked Example: $2,000 PIA</h2>
<p>Take a worker with an FRA of 67 and a primary insurance amount (PIA) of $2,000 a month. Claiming at 62 pays roughly $1,400 (70% of PIA). Waiting until FRA pays the full $2,000. Delaying all the way to 70 pushes the check to about $2,480 a month — 124% of PIA, and 77% more than the age-62 amount, for life.</p>

<h2>When Does Delaying Pay Off?</h2>
<p>Because the age-70 benefit is permanently higher, the extra income eventually overtakes what you would have collected by claiming earlier — known as the break-even age. For most comparisons, that point falls in the late 70s to early 80s (around 82 years and 6 months when comparing 67 vs. 70 with no COLA). Someone who delays from FRA to 70 and lives into their mid-80s or beyond typically comes out ahead in cumulative lifetime benefits.</p>
<p>To see how your own break-even age lines up with your health and financial plans, try the <a href="/calculators/break-even" class="underline text-amber-700 font-bold">Break-Even Calculator</a>.</p>

<h2>Planning Income While You Delay</h2>
<p>Delaying a claim means deciding how household expenses will be covered before the larger benefit begins—such as part-time work, savings, or retirement-account withdrawals. Compare tax effects and health coverage before choosing a bridge plan.</p>

<h2>2026–2027 Context: COLA, Average Benefit &amp; Age-70 Maximums</h2>
<p>Social Security benefits received a 2.8% COLA in 2026 and rise by an official <strong>3.6% COLA in January 2027</strong>, lifting the average retired-worker benefit by about $75/month to roughly <strong>$2,170/month</strong>. For career maximum earners retiring at age 70, the maximum monthly benefit rises from $5,181 in 2026 to <strong>$5,358 in 2027</strong>. Delayed retirement credits stack cleanly with every annual COLA awarded from age 62 onward.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/delayret.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration</a></p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>Do delayed retirement credits increase spousal benefits?</h3>
<p>No. A spousal benefit is based on the higher earner's FRA Primary Insurance Amount (capped at 50%) and does not grow with delayed retirement credits. However, survivor benefits for a widow or widower do reflect delayed retirement credits.</p>

<h3>What happens if I delay past age 70?</h3>
<p>Nothing extra. Delayed retirement credits stop accruing the month you turn 70, so there is no financial reason to wait past age 70 to file.</p>

<h3>Do delayed retirement credits affect survivor benefits?</h3>
<p>Yes. If you delay claiming and pass away, your surviving spouse's survivor benefit is generally based on the higher amount you were receiving or had earned, including any delayed retirement credits accrued up to age 70.</p>

<h3>When are delayed retirement credits actually added to my check?</h3>
<p>If you file at age 70, all accrued delayed retirement credits are included immediately in your starting benefit. If you file between FRA and 70 during a calendar year, SSA credits remaining months earned in that year starting the following January.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/planner/delayret.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration</a></p>

<p>Ready to see how delaying changes your specific numbers? Use the <a href="/calculators/benefits-estimator" class="underline text-amber-700 font-bold">Benefits Estimator</a> to model your PIA at different claiming ages.</p>`
  },
  {
    slug: "check-how-much-social-security-i-will-get",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate monthly benefits using your earnings and claiming age.",
      },
      {
        href: "/calculators/earnings-test",
        label: "Social Security Earnings Test Calculator",
        description: "Check how work income affects benefits before FRA.",
      },
      {
        href: "/calculators/tax-calculator",
        label: "Social Security Benefits Tax Calculator",
        description: "Estimate federal taxes on your benefits.",
      },
    ],
    title: "How Much Will I Get From Social Security? Check Your Payout (2026–2027)",
    metaTitle: "Check Your Social Security Payout: 2026–2027 Guide",
    metaDescription: "Learn how to check your official Social Security estimate online, compare 2026 and 2027 maximums ($4,188 at FRA; $5,358 at 70), and verify your earnings record.",
    excerpt: "Planning for retirement starts with accurate numbers. Discover how to access your personalized SSA statement, compare 2026–2027 limits, and use our free estimator.",
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-07-23",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    image: "/images/articles/check-how-much-social-security-i-will-get.webp",
    imageAlt: "A benefit statement and monthly payment chart illustrate how to check an estimated Social Security amount.",
    content: `<p>Planning for retirement starts with knowing what income you can count on. The Social Security Administration (SSA) gives every worker free, direct access to a personalized benefit estimate — you don't need to guess or rely on generic averages.</p>

<h2>How Can I Check How Much I Will Get From Social Security?</h2>
<p>The fastest way to check how much you will get from Social Security is to create a free <strong>my Social Security</strong> account at ssa.gov. Your account displays your personalized Social Security Statement, which shows estimated monthly benefits at age 62, full retirement age, and age 70, based on your actual earnings record.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/myaccount/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — my Social Security</a></p>

<h2>Step-by-Step: Checking Your Estimated Benefit Amount</h2>
<h3>1. Create or Log In to Your my Social Security Account</h3>
<p>Visit ssa.gov and sign in using Login.gov or ID.me. Once logged in, you can view your full earnings history and personalized benefit estimates instantly.</p>

<h3>2. Review Your Social Security Statement</h3>
<p>Your online Statement breaks down estimated monthly payments for early retirement (age 62), full retirement age, and delayed retirement (up to age 70). It also lists disability and survivor benefit estimates for your family, along with your full lifetime earnings record so you can verify it is accurate.</p>

<h3>3. Use Online Benefit Calculators</h3>
<p>If you want to model different retirement dates or income scenarios before logging into SSA, use our private <a href="/calculators/benefits-estimator" class="underline text-amber-700 font-bold">Benefits Estimator</a> to see how your monthly check changes across claiming ages.</p>

<h3>4. Compare Your Claiming Ages</h3>
<p>Claiming before full retirement age permanently reduces your check, while delaying up to age 70 increases it through delayed retirement credits. Our <a href="/calculators/retirement-age" class="underline text-amber-700 font-bold">Retirement Age Calculator</a> shows your exact FRA milestone by birth year.</p>

<h2>2026 and 2027 Social Security Maximum Benefits at a Glance</h2>
<p>Here is how claiming age affects the maximum possible monthly benefit in 2026 and 2027 for workers retiring in January with career earnings at or above the taxable maximum since age 22:</p>

<table class="w-full border-collapse my-4">
  <thead>
    <tr class="bg-slate-100">
      <th class="border border-slate-300 px-3 py-2 text-left">Claiming Age</th>
      <th class="border border-slate-300 px-3 py-2 text-left">2026 Maximum</th>
      <th class="border border-slate-300 px-3 py-2 text-left">2027 Maximum</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="border border-slate-300 px-3 py-2">Age 62 (earliest)</td>
      <td class="border border-slate-300 px-3 py-2">$2,969</td>
      <td class="border border-slate-300 px-3 py-2"><strong>$3,094</strong></td>
    </tr>
    <tr>
      <td class="border border-slate-300 px-3 py-2">Full Retirement Age (67 in 2027)</td>
      <td class="border border-slate-300 px-3 py-2">$4,152</td>
      <td class="border border-slate-300 px-3 py-2"><strong>$4,188</strong></td>
    </tr>
    <tr>
      <td class="border border-slate-300 px-3 py-2">Age 70 (maximum delayed credits)</td>
      <td class="border border-slate-300 px-3 py-2">$5,181</td>
      <td class="border border-slate-300 px-3 py-2"><strong>$5,358</strong></td>
    </tr>
  </tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/examplemax.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Workers With Maximum-Taxable Earnings</a> &amp; <a href="https://www.ssa.gov/faqs/en/questions/KA-01897.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Maximum Benefit FAQ</a></p>

<p>These are maximum figures for career top earners only — most retirees receive less. Following the <strong>3.6% 2027 COLA</strong>, SSA estimates the average retired-worker benefit rises by about <strong>$75 per month</strong> starting January 2027 (from roughly $2,095 to about <strong>$2,170/month</strong>).</p>

<h2>Why Your Estimate May Differ From the Table Above</h2>
<p>SSA calculates your benefit using your highest 35 years of indexed earnings. If you have fewer than 35 years of work history, zero-earning years are averaged in, lowering your estimate. Earnings only count up to each year's taxable maximum — <strong>$184,500 in 2026</strong> and <strong>$192,300 in 2027</strong>.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — 2027 Cost-of-Living Adjustment Fact Sheet</a></p>

<p>If you work while collecting benefits before FRA, the earnings test applies. If you are under FRA all year, SSA deducts $1 for every $2 earned above <strong>$24,480 in 2026</strong> or <strong>$25,560 in 2027</strong>. In the year you reach FRA, the limit is <strong>$65,160 in 2026</strong> or <strong>$67,920 in 2027</strong>. Check your numbers with our <a href="/calculators/earnings-test" class="underline text-amber-700 font-bold">Earnings Test Calculator</a>.</p>

<h2>How Cost-of-Living Adjustments (COLA) and Trust Fund Projections Apply</h2>
<p>SSA applies an annual COLA based on CPI-W inflation data: 2.8% for 2026 and <strong>3.6% for 2027</strong>. Note that the 2026 Trustees Report projects the retirement and survivors trust fund (OASI) can pay full benefits until the fourth quarter of 2032 (combined retirement and disability funds until 2034) absent Congressional action, after which incoming revenue would still cover roughly 78% (OASI) or 83% (combined) of scheduled benefits. These are long-term trust-fund projections, not reductions to current estimates.</p>

<h2>Don't Forget Medicare and Taxes</h2>
<p>Your net Social Security check is often lower than your gross benefit once Medicare Part B premiums ($202.90/month in 2026; <strong>$209.40/month in 2027</strong>) are deducted. Use our <a href="/calculators/medicare-cost" class="underline text-amber-700 font-bold">Medicare Cost Calculator</a> and <a href="/calculators/tax-calculator" class="underline text-amber-700 font-bold">Tax Calculator</a> to estimate your net retirement income.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>How do I check my Social Security benefit amount online?</h3>
<p>Create or log in to a free my Social Security account at ssa.gov using Login.gov or ID.me. Your account shows a personalized Statement with estimated benefits at age 62, full retirement age, and age 70 based on your earnings history.</p>

<h3>Can I check my Social Security estimate without an account?</h3>
<p>You can use educational estimators like ours for ballpark scenarios, but an official estimate tied to your real earnings record requires signing in to a verified my Social Security account.</p>

<h3>How often does my Social Security estimate update?</h3>
<p>Your estimate updates annually as SSA records new W-2 or self-employment earnings and applies the new COLA. Log in each year to confirm every year's earnings were reported accurately.</p>

<h3>What's the difference between my benefit at 62 versus 70?</h3>
<p>Claiming at 62 permanently reduces your monthly check compared with waiting until full retirement age, while delaying up to age 70 adds delayed retirement credits. For 2027, SSA's maximum benefit ranges from $3,094 at age 62 to $5,358 at age 70.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/examplemax.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Maximum Social Security Retirement Benefit</a></p>

<h3>Where can I find my nearest Social Security office if I need in-person help?</h3>
<p>Use our <a href="/calculators/office-locator" class="underline text-amber-700 font-bold">Office Locator guide</a> to find your nearest SSA field office and prepare the documents needed for an appointment.</p>`
  },
  {
    slug: "social-security-survivor-benefits-guide",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Model your personal retirement benefit before comparing survivor switching.",
      },
      {
        href: "/calculators/earnings-test",
        label: "Social Security Earnings Test Calculator",
        description: "Check 2026–2027 earnings limits if working while receiving survivor checks.",
      },
    ],
    title: "Social Security Survivor Benefits (2026–2027): 71.5% to 100% Widow Rules",
    metaTitle: "Social Security Survivor Benefits: 2026–2027 Rules",
    metaDescription: "Learn how Social Security survivor benefits are calculated, compare claiming ages from 60 to FRA, check 2026–2027 earnings limits, and plan benefit switching.",
    excerpt: "Survivor benefits provide a critical lifeline for widows and widowers. Discover eligibility rules, 2026–2027 earnings limits, and how claiming age affects your check.",
    category: "Survivor Benefits",
    author: "Amine Saadi",
    date: "2026-07-26",
    lastUpdated: "2026-12-12",
    readTime: "8 min read",
    featured: false,
    image: "/images/articles/social-security-survivor-benefits-guide.webp",
    imageAlt: "Two linked benefit paths and a protective arch illustrate Social Security survivor benefits.",
    content: `<p>Social Security survivor benefits provide monthly cash payments to the surviving spouse and dependents of a deceased worker who earned enough Social Security work credits. Depending on your age and situation, a surviving widow or widower can receive between 71.5% and 100% of the deceased worker's basic benefit amount. Eligible surviving spouses can claim these monthly benefits starting as early as age 60, or age 50 if disabled.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/pubs/EN-05-10084.pdf" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA Publication No. 05-10084</a></p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 my-6">
  <p class="font-semibold text-amber-900 mb-1">Quick Answer</p>
  <p class="text-slate-700 text-sm">Surviving spouses can claim <strong>Social Security survivor benefits</strong> starting at age 60 (age 50 if disabled), receiving 71.5% of the deceased worker's benefit amount. If you wait until your survivor full retirement age, you receive 100%. Surviving spouses can also switch between survivor benefits and their own worker retirement benefits to maximize lifetime payouts.</p>
</div>

<h2>What Are Social Security Survivor Benefits and Who Is Eligible?</h2>
<p>Social Security survivor benefits are monthly payments made by the Social Security Administration (SSA) to eligible family members after a covered worker dies. To qualify for full survivor benefits, the deceased worker generally needed up to 40 work credits, though younger workers' families can qualify if the worker accumulated at least 6 credits in the 3 years before death.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/survivor" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA.gov Survivor Overview</a></p>

<ul>
  <li><strong>Surviving Spouses aged 60 or older</strong> (or age 50 or older if disabled).</li>
  <li><strong>Surviving Divorced Spouses</strong> if the marriage lasted at least 10 years and the survivor is unmarried (or remarried at age 60 or older).</li>
  <li><strong>Surviving Spouses caring for a child</strong> under age 16 or disabled, regardless of the surviving spouse's age.</li>
  <li><strong>Unmarried Children</strong> under age 18 (or up to age 19 if still attending elementary or secondary school full time).</li>
  <li><strong>Disabled Adult Children</strong> whose disability began before age 22.</li>
  <li><strong>Dependent Parents aged 62 or older</strong> who relied on the deceased worker for at least half of their financial support.</li>
</ul>

<h2>How Much Can a Widow or Widower Receive From Social Security?</h2>
<p>If you claim survivor benefits at your own survivor full retirement age (FRA), you receive <strong>100%</strong> of the deceased worker's benefit (including any delayed retirement credits they earned). Claiming early reduces the check down to <strong>71.5%</strong> at age 60.</p>

<div class="overflow-x-auto my-6">
  <table class="w-full text-left border-collapse border border-slate-200">
    <thead>
      <tr class="bg-slate-100 text-slate-800">
        <th class="p-3 border border-slate-200">Claiming Age</th>
        <th class="p-3 border border-slate-200">Survivor Benefit Percentage</th>
        <th class="p-3 border border-slate-200">Example Monthly Payment ($2,000 Base)</th>
      </tr>
    </thead>
    <tbody class="text-slate-700">
      <tr>
        <td class="p-3 border border-slate-200"><strong>Age 60</strong> (Earliest standard age)</td>
        <td class="p-3 border border-slate-200">71.5%</td>
        <td class="p-3 border border-slate-200">$1,430 per month</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200"><strong>Age 61</strong></td>
        <td class="p-3 border border-slate-200">About 75.6%</td>
        <td class="p-3 border border-slate-200">About $1,511 per month</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200"><strong>Age 63</strong></td>
        <td class="p-3 border border-slate-200">About 83.7%</td>
        <td class="p-3 border border-slate-200">About $1,674 per month</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200"><strong>Age 65</strong></td>
        <td class="p-3 border border-slate-200">About 91.9%</td>
        <td class="p-3 border border-slate-200">About $1,837 per month</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200"><strong>Age 67</strong> (Survivor FRA for 1962+)</td>
        <td class="p-3 border border-slate-200">100.0%</td>
        <td class="p-3 border border-slate-200">$2,000 per month</td>
      </tr>
    </tbody>
  </table>
  <p class="text-xs text-slate-400 mt-2">Percentages assume a survivor FRA of 67 (born 1962 or later). In addition, an eligible surviving spouse or child can receive a one-time $255 lump-sum death payment.</p>
</div>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/survivor/amount" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA.gov Survivor Payout Amounts</a></p>

<h2>What Is the Survivor Full Retirement Age Schedule?</h2>
<p>The full retirement age for survivor benefits follows a slightly earlier schedule than standard retirement FRA. For survivors born 1945–1956, survivor FRA is 66. It increases two months per birth year (e.g., 66 and 8 months for 1960; 66 and 10 months for 1961) until reaching <strong>67</strong> for survivors born in <strong>1962 or later</strong>.</p>

<h2>Can You Work While Receiving Survivor Benefits? (2026–2027 Limits)</h2>
<p>If you work while collecting survivor benefits before reaching your full retirement age, the Retirement Earnings Test applies:</p>
<ul>
  <li><strong>Under FRA all year:</strong> SSA withholds $1 in benefits for every $2 earned above <strong>$24,480 in 2026</strong> or <strong>$25,560 in 2027</strong>.</li>
  <li><strong>Year you reach FRA:</strong> SSA withholds $1 for every $3 earned above <strong>$65,160 in 2026</strong> or <strong>$67,920 in 2027</strong> before your FRA month.</li>
  <li><strong>At FRA and older:</strong> No earnings limit applies. Withheld benefits are credited back via a monthly recalculation at FRA.</li>
</ul>
<p>Estimate your potential withholding with our <a href="/calculators/earnings-test" class="text-amber-700 underline hover:text-amber-800">Earnings Test Calculator</a>.</p>

<h2>How Does the Survivor Benefit Switching Strategy Work?</h2>
<p>Unlike living spousal benefits, survivor benefits and your own worker retirement benefits are not subject to deemed filing. A surviving spouse can claim reduced survivor benefits at age 60 while letting their own worker retirement benefit grow by 8% per year up to age 70—or vice versa—and then switch to the higher payment. Learn how dual entitlement and benefit switching work in our guide on <a href="/blog/can-you-collect-survivor-benefits-and-your-own-social-security-at-the-same-time" class="text-amber-700 underline hover:text-amber-800">collecting survivor benefits and your own Social Security</a>.</p>

<h2>How Does Remarriage Affect Survivor Benefits?</h2>
<p>If you remarry <strong>before age 60</strong> (or before age 50 if disabled), you generally lose eligibility for survivor benefits on your deceased spouse's record while that new marriage lasts. Remarrying <strong>at age 60 or older</strong> (50+ if disabled) does not affect your eligibility for survivor benefits.</p>

<h2>How to Apply for Social Security Survivor Benefits</h2>
<p>Survivor benefit claims generally require contacting the SSA at 1-800-772-1213 or scheduling an appointment at a local field office. Prepare proof of death, your birth certificate and SSN, marriage certificate or divorce decree, W-2s/tax returns, and direct deposit details. Use our <a href="/calculators/office-locator" class="text-amber-700 underline hover:text-amber-800">Office Locator guide</a> to prepare for your visit.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>How much does a widow get from Social Security survivor benefits?</h3>
<p>A widow receives between 71.5% and 100% of the deceased spouse's benefit amount depending on claiming age—71.5% at age 60, scaling up to 100% at survivor full retirement age.</p>

<h3>Can I collect my own Social Security and my deceased spouse's benefit at the same time?</h3>
<p>No, you cannot stack both full checks simultaneously. SSA pays your own retirement benefit first and adds a survivor supplement so your total equals the higher amount—though you can claim one first and switch to the other later.</p>

<h3>What happens to Social Security survivor benefits if I remarry after age 60?</h3>
<p>Remarrying at age 60 or older does not reduce or eliminate your eligibility for survivor benefits on your deceased spouse's record.</p>

<h3>How long do children receive Social Security survivor benefits?</h3>
<p>Unmarried dependent children receive monthly survivor benefits until age 18 (or age 19 if still enrolled full time in high school). Children disabled before age 22 can receive lifetime survivor benefits.</p>

<h3>Is there a maximum limit on family survivor benefits?</h3>
<p>Yes, the Maximum Family Benefit generally caps combined family payouts on a single deceased worker's record at 150% to 188% of the worker's Primary Insurance Amount.</p>`
  },
  {
    slug: "can-you-collect-survivor-benefits-and-your-own-social-security-at-the-same-time",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate your personal retirement benefit at ages 62, FRA, and 70.",
      },
      {
        href: "/calculators/earnings-test",
        label: "Social Security Earnings Test Calculator",
        description: "Check 2026–2027 earnings limits if working before FRA.",
      },
    ],
    title: "Can You Collect Survivor Benefits & Your Own Social Security? (2026–2027)",
    metaTitle: "Social Security Survivor vs. Own Benefits (2026–2027)",
    metaDescription: "Understand how Social Security coordinates survivor benefits with retirement benefits, the benefit switching strategy, and 2026–2027 earnings limits.",
    excerpt: "Losing a spouse creates financial uncertainty. Discover how SSA coordinates dual entitlement and how the 'Switching Strategy' maximizes lifetime income.",
    category: "Survivor Benefits",
    author: "Amine Saadi",
    date: "2026-07-26",
    lastUpdated: "2026-12-12",
    readTime: "7 min read",
    featured: false,
    image: "/images/articles/can-you-collect-survivor-benefits-and-your-own-social-security-at-the-same-time.webp",
    imageAlt: "Two benefit cards feed into one payment path to illustrate survivor and retirement benefit coordination.",
    content: `<p class="text-lg text-slate-700 leading-relaxed mb-6">You cannot collect full payments from survivor benefits and your own Social Security retirement benefits simultaneously. Under federal dual entitlement rules, the Social Security Administration pays your earned retirement benefit first, then tops it off with a supplemental survivor payment up to the higher amount.</p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 my-6">
  <p class="font-semibold text-amber-900 mb-1">Quick Answer: Dual Benefit Rules</p>
  <p class="text-slate-700 text-sm">Federal law prohibits stacking full survivor benefits on top of your own worker retirement benefit. If both benefits apply, Social Security pays your personal retirement amount first and adds any excess from the survivor benefit so your monthly check equals the larger amount. However, you <em>can</em> claim one benefit early and switch to the other later.</p>
</div>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">How Does the Social Security Dual Entitlement Rule Work?</h2>
<p class="text-slate-700 leading-relaxed mb-4">When a surviving spouse qualifies for both personal earned worker benefits and a survivor benefit based on a deceased spouse's earnings record, Social Security funds your own earned retirement benefit first. If the deceased spouse's survivor benefit is higher, SSA adds the difference so your gross monthly payment equals the larger entitlement.</p>
<p class="text-slate-700 leading-relaxed mb-4">You can project your personal retirement baseline across claiming ages using our <a href="/calculators/benefits-estimator" class="underline text-amber-700 font-bold">Benefits Estimator Calculator</a>, and review full survivor rules in our <a href="/blog/social-security-survivor-benefits-guide" class="underline text-amber-700 font-bold">survivor benefits guide</a>.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/survivors/planner/survivorstogether.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration</a></p>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">What Is the Difference Between Stacking and Switching Benefits?</h2>
<p class="text-slate-700 leading-relaxed mb-4">While you cannot stack full payments simultaneously, surviving spouses are exempt from mandatory deemed filing rules. This allows you to claim one benefit early while letting the other benefit grow untouched:</p>

<div class="overflow-x-auto my-6">
  <table class="w-full text-sm text-left border-collapse border border-slate-200">
    <thead class="bg-slate-100 text-slate-800 font-semibold">
      <tr>
        <th class="p-3 border border-slate-200">Execution Strategy</th>
        <th class="p-3 border border-slate-200">Initial Claim (Early)</th>
        <th class="p-3 border border-slate-200">Secondary Switch (Later)</th>
        <th class="p-3 border border-slate-200">Primary Advantage</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 text-slate-700">
      <tr>
        <td class="p-3 border border-slate-200 font-medium">Strategy A: Maximize Personal Record</td>
        <td class="p-3 border border-slate-200">Survivor Benefit at Age 60 (71.5%)</td>
        <td class="p-3 border border-slate-200">Switch to Own Retirement at Age 70 (124–132%)</td>
        <td class="p-3 border border-slate-200">Provides cash flow while maximizing personal delayed credits.</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200 font-medium">Strategy B: Maximize Deceased Record</td>
        <td class="p-3 border border-slate-200">Own Retirement Benefit at Age 62 (70–75%)</td>
        <td class="p-3 border border-slate-200">Switch to Survivor Benefit at Survivor FRA (100%)</td>
        <td class="p-3 border border-slate-200">Provides early income while allowing survivor rate to reach 100%.</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/OP_Home/handbook/handbook.04/handbook-0400.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration Handbook</a></p>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">How Does Age Affect Survivor and Retirement Calculations?</h2>
<p class="text-slate-700 leading-relaxed mb-4">Surviving spouses can claim survivor checks at age 60 (71.5% of the worker's benefit) or age 50 if disabled, while personal retirement cannot start until age 62. Crucially, personal retirement earns 8% annual delayed retirement credits up to age 70, whereas survivor benefits cap at 100% at survivor full retirement age and do not grow after FRA. Check your retirement FRA using our <a href="/calculators/retirement-age" class="underline text-amber-700 font-bold">Retirement Age Calculator</a>.</p>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">Does Working Affect Dual Survivor and Retirement Benefits? (2026–2027)</h2>
<p class="text-slate-700 leading-relaxed mb-4">If you claim either survivor or personal retirement benefits before full retirement age and continue working, the Retirement Earnings Test applies. If under FRA all year, SSA withholds $1 in benefits for every $2 earned above <strong>$24,480 in 2026</strong> or <strong>$25,560 in 2027</strong>. In the year you reach FRA, SSA withholds $1 for every $3 earned above <strong>$65,160 in 2026</strong> or <strong>$67,920 in 2027</strong> prior to your FRA month. Model your work wages with our <a href="/calculators/earnings-test" class="underline text-amber-700 font-bold">Earnings Test Calculator</a>.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/rtea.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration</a></p>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">Does Remarriage Affect Dual Entitlement?</h2>
<p class="text-slate-700 leading-relaxed mb-4">Yes, if you remarry before age 60 (or age 50 if disabled), you generally lose eligibility for survivor benefits on your deceased spouse's record while the new marriage lasts, though your own personal retirement benefit is never affected. Remarrying at age 60 or older does not affect either benefit.</p>

<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">Frequently Asked Questions (FAQ)</h2>

<h3 class="text-lg font-bold text-slate-800 mt-6 mb-2">Can you collect survivor benefits and your own Social Security at the same time?</h3>
<p class="text-slate-700 leading-relaxed mb-4">No, you cannot combine full amounts from both programs. Under dual entitlement rules, Social Security pays your personal retirement benefit first and adds a supplemental survivor amount to bring your total check up to the higher of the two benefit values.</p>

<h3 class="text-lg font-bold text-slate-800 mt-6 mb-2">Can I switch from survivor benefits to my own retirement benefit later?</h3>
<p class="text-slate-700 leading-relaxed mb-4">Yes. You can claim survivor benefits as early as age 60 and later switch to your own worker retirement benefit at age 70 if your earned retirement benefit grows larger due to delayed retirement credits.</p>

<h3 class="text-lg font-bold text-slate-800 mt-6 mb-2">Do survivor benefits grow past full retirement age?</h3>
<p class="text-slate-700 leading-relaxed mb-4">No. Survivor benefits reach their maximum value at your survivor full retirement age and do not earn delayed retirement credits.</p>

<h3 class="text-lg font-bold text-slate-800 mt-6 mb-2">Is the $255 lump-sum death payment added to monthly survivor benefits?</h3>
<p class="text-slate-700 leading-relaxed mb-4">Yes. The one-time $255 lump-sum death payment is a separate single payment to a qualifying surviving spouse or child.</p>`
  },
  {
    slug: "social-security-benefits-for-children-after-parent-death",
    title: "Social Security Benefits for Children (2026–2027): The 75% Payout Rule",
    metaTitle: "Social Security Child Survivor Benefits (2026–2027)",
    metaDescription: "How much does Social Security pay children after a parent's death? Learn the 75% payout rule, family maximum caps, age limits, and 2026–2027 rules.",
    excerpt: "When a parent passes away, dependent children may receive up to 75% of the parent's benefit. Discover eligibility rules, student extensions, and family maximum caps.",
    category: "Survivor Benefits",
    author: "Amine Saadi",
    date: "2026-07-27",
    lastUpdated: "2026-12-12",
    readTime: "8 min read",
    featured: false,
    image: "/images/articles/social-security-benefits-for-children-after-parent-death.webp",
    imageAlt: "A child figure beneath a protective arch illustrates survivor benefits for eligible children.",
    content: `<p>Eligible minor children can receive <strong>Social Security benefits for children after a parent's death</strong> equal to 75% of the deceased parent's primary insurance amount. To qualify, a child must be unmarried and under age 18, up to age 19 if enrolled full-time in elementary or secondary school, or any age if disabled before turning 22.</p>

<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/pubs/EN-05-10085.pdf" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration (PDF)</a></p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 my-6">
  <p class="font-semibold text-amber-900 mb-1">Quick Answer</p>
  <p class="text-amber-800 text-sm">When a working parent dies, dependent unmarried children under age 18 (or 19 if still in high school) generally qualify for monthly survivor payments equal to 75% of the parent's full benefit rate. Total family payments are subject to a statutory family maximum limit, typically capping combined household benefits between 150% and 188% of the worker's basic benefit.</p>
</div>

<h2>Who Qualifies for Child Survivor Benefits?</h2>
<p>To qualify for monthly survivor checks, the deceased parent must have accumulated sufficient Social Security work credits. Older workers generally need up to 40 credits, while a special protective rule allows dependent children to qualify if the deceased parent earned at least 6 credits during the 13-quarter period ending with death.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/survivor" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA Survivor Benefits Overview</a></p>

<ul>
  <li><strong>Biological Children:</strong> Automatically recognized provided legal paternity or maternity is established under state law.</li>
  <li><strong>Legally Adopted Children:</strong> Fully eligible once the adoption decree is finalized.</li>
  <li><strong>Stepchildren:</strong> Eligible if the step-relationship existed for at least nine months prior to the parent's death and the child received at least half of their financial support from the stepparent.</li>
  <li><strong>Dependent Grandchildren and Step-grandchildren:</strong> Eligible if the natural parents are deceased or disabled and the child lived with and was supported by the grandparent before age 18.</li>
</ul>

<h2>Age Limits and Student Extensions</h2>
<p>Monthly payments stop the month before the child turns 18—unless the child is still attending elementary or secondary (high) school full time, in which case benefits continue until high school graduation or age 19 (whichever comes first). College attendance does not qualify. Adult children disabled before age 22 can receive benefits indefinitely while unmarried.</p>

<h2>How Much Money Does a Child Receive?</h2>
<p>Each eligible child receives a baseline benefit of <strong>75%</strong> of the deceased parent's Primary Insurance Amount (PIA), subject to the Family Maximum Benefit cap. Review adult widow and household rules in our <a href="/blog/social-security-survivor-benefits-guide" class="text-amber-700 underline font-medium hover:text-amber-900">Social Security survivor benefits guide</a>.</p>

<div class="overflow-x-auto my-6">
  <table class="w-full text-left text-sm border-collapse border border-slate-200">
    <thead class="bg-slate-100 text-slate-700 font-semibold">
      <tr>
        <th class="p-3 border border-slate-200">Survivor Beneficiary Type</th>
        <th class="p-3 border border-slate-200">Standard Payout Percentage</th>
        <th class="p-3 border border-slate-200">Key Qualification Rule</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200">
      <tr>
        <td class="p-3 border border-slate-200">Minor Child</td>
        <td class="p-3 border border-slate-200">75% of deceased worker's PIA</td>
        <td class="p-3 border border-slate-200">Unmarried, under age 18</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200">High School Student</td>
        <td class="p-3 border border-slate-200">75% of deceased worker's PIA</td>
        <td class="p-3 border border-slate-200">Unmarried, age 18–19, full-time K-12</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200">Disabled Adult Child</td>
        <td class="p-3 border border-slate-200">75% of deceased worker's PIA</td>
        <td class="p-3 border border-slate-200">Disability onset prior to age 22</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200">Surviving Spouse Caring for Child</td>
        <td class="p-3 border border-slate-200">75% of deceased worker's PIA</td>
        <td class="p-3 border border-slate-200">Caring for child under age 16 or disabled</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>How Does the Social Security Maximum Family Benefit Work?</h2>
<p>The Maximum Family Benefit (MFB) caps total combined monthly payments on a single deceased worker's record at roughly 150% to 188% of the worker's PIA. If the combined checks of multiple children and a surviving spouse exceed this cap, each dependent's payment is reduced proportionally (while a divorced surviving spouse's benefit does not count against the family cap).</p>

<h2>Does Surviving Spouse Remarriage Affect a Child's Benefits?</h2>
<p>No. A surviving parent's remarriage does not reduce or terminate a minor child's survivor benefit. For adult remarriage rules, see our guide on <a href="/blog/can-you-collect-survivor-benefits-and-your-own-social-security-at-the-same-time" class="text-amber-700 underline font-medium hover:text-amber-900">collecting survivor benefits and your own Social Security</a>.</p>

<h2>How to Apply for Child Survivor Benefits</h2>
<p>Call SSA at <strong>1-800-772-1213</strong> (TTY 1-800-325-0778) to schedule a phone or local office appointment. Gather the death certificate, the deceased parent's SSN, the child's birth certificate and SSN, and direct deposit information for the representative payee account. Use our <a href="/calculators/office-locator" class="text-amber-700 underline font-medium hover:text-amber-900">Office Locator guide</a> for visit preparation.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>Can stepchildren get Social Security survivor benefits if a parent dies?</h3>
<p>Yes, if the step-relationship existed for at least nine months before the stepparent's death and the stepparent provided at least 50% of the child's financial support.</p>

<h3>Do child survivor benefits count as taxable income?</h3>
<p>Social Security survivor benefits paid to a child are treated as the child's income for tax purposes, not the parent's. If the child's own provisional income stays below the $25,000 single threshold, the benefits are not taxed.</p>

<h3>What happens to Social Security child benefits if the child gets a job?</h3>
<p>If a child receiving survivor benefits earns income from work, the annual earnings test applies ($24,480 in 2026; <strong>$25,560 in 2027</strong>). SSA withholds $1 in benefits for every $2 earned above the limit, affecting only the working child's benefit.</p>

<h3>Can a child receive survivor benefits from both deceased parents?</h3>
<p>No, a child cannot collect two full survivor payments simultaneously. SSA evaluates both parents' records and pays the single higher monthly benefit amount.</p>

<h3>Is there a one-time lump-sum death payment for surviving children?</h3>
<p>If there is no eligible surviving spouse, the one-time $255 lump-sum death payment can be paid directly to an eligible child who was entitled to benefits on the worker's record.</p>`
  },
  {
    slug: "how-to-apply-for-supplemental-security-income",
    relatedTools: [
      {
        href: "/calculators/office-locator",
        label: "Social Security Office Visit Guide",
        description: "Find an SSA office and prepare for an in-person visit.",
      },
    ],
    title: "How to Apply for SSI (2026–2027): Step-by-Step Checklist & Interview Tips",
    metaTitle: "Apply for Supplemental Security Income: 2026–2027",
    metaDescription: "Ready to file for SSI? Learn who can apply online, the required income and resource documents, and how to prepare for the SSA interview.",
    excerpt: "The SSI application process is detailed. Discover who can apply online, what documents to prepare, and how 2027 rates ($1,029 individual) work.",
    category: "SSI",
    author: "Amine Saadi",
    date: "2026-07-28",
    lastUpdated: "2026-12-12",
    readTime: "7 min read",
    featured: false,
    image: "/images/articles/how-to-apply-for-supplemental-security-income.webp",
    imageAlt: "A three-step application checklist illustrates how to prepare and apply for SSI.",
    content: `<p>You can apply for Supplemental Security Income (SSI) online, by phone, or in person at a Social Security office, depending on your age and situation. Most applicants complete a phone or in-person interview with an SSI specialist, provide documentation of income and resources, and then wait for a decision.</p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 my-6">
  <p class="font-semibold text-amber-900 mb-1">Quick Answer</p>
  <p class="text-slate-700 text-sm">To apply for SSI, call SSA at <strong>1-800-772-1213</strong> to schedule an interview, or start your claim online if you are between 18 and 64 years and 10 months old, unmarried, and filing concurrently with an SSDI claim. For 2027, the maximum federal payment rises to <strong>$1,029/month</strong> ($1,544 for a couple).</p>
</div>

<h2>Can You Apply for SSI Online?</h2>
<p>Online SSI applications are currently available to applicants between <strong>18 and 64 years and 10 months old</strong> who have never married, have never applied for SSI before, and are filing for SSI at the same time as an SSDI claim. SSA is expanding online access over time, including streamlined digital forms without wet-signature hurdles.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/ssi/text-apply-ussi.htm" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — SSI Application Process and Applicant Rights</a></p>

<p>If you don't meet the online criteria (for example, if you are 65 or older), start your request at ssa.gov or call SSA to complete an interview with a specialist. Review SSDI differences in our <a href="/guides/disability" class="underline text-amber-700 font-bold">SSDI eligibility guide</a>.</p>

<h2>How Do You Apply by Phone or in Person?</h2>
<table>
  <thead>
    <tr>
      <th>Application Method</th>
      <th>How to Start</th>
      <th>Best For</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Online (iClaim)</strong></td>
      <td>ssa.gov application portal</td>
      <td>Ages 18–64 years 10 months, unmarried, filing concurrently with SSDI</td>
    </tr>
    <tr>
      <td><strong>Phone Appointment</strong></td>
      <td>1-800-772-1213 (TTY 1-800-325-0778)</td>
      <td>Most applicants, including those 65 and older</td>
    </tr>
    <tr>
      <td><strong>In-Person Appointment</strong></td>
      <td>Local SSA field office</td>
      <td>Applicants who prefer face-to-face help or have complex document reviews</td>
    </tr>
  </tbody>
</table>

<p>Find your closest field office and print a visit checklist with our <a href="/calculators/office-locator" class="underline text-amber-700 font-bold">Office Locator</a>.</p>

<h2>What Documents Do You Need to Apply for SSI?</h2>
<ul>
  <li><strong>Proof of identity:</strong> Birth certificate or proof of age, plus your Social Security number.</li>
  <li><strong>Proof of income:</strong> Pay stubs, tax returns, or documentation of any pensions or benefits received.</li>
  <li><strong>Proof of resources:</strong> Bank statements, vehicle registration, life insurance policies, and asset details ($2,000 individual / $3,000 couple caps).</li>
  <li><strong>Proof of living arrangement:</strong> Lease, mortgage statement, or details on how household expenses are shared.</li>
  <li><strong>Medical evidence:</strong> If applying based on disability or blindness, records and provider details.</li>
  <li><strong>Direct deposit information:</strong> Bank routing and account numbers.</li>
</ul>

<p>For full details on asset exclusions and 2027 federal rates ($1,029 individual / $1,544 couple), see our <a href="/blog/ssi-payment-amounts-2027" class="underline text-amber-700 font-bold">2027 SSI payment amounts guide</a> and <a href="/blog/supplemental-security-income" class="underline text-amber-700 font-bold">SSI asset test guide</a>.</p>

<h2>What Happens During the SSI Interview and Decision Timeline?</h2>
<p>During the interview, an SSA representative reviews your income, bank balances, living arrangements, and—if applicable—medical history. Age-based claims that only require financial verification often process faster than disability-based claims requiring a medical review. Apply promptly rather than waiting for every document, because SSI generally cannot pay benefits prior to your protective filing date.</p>

<h2>What If Your SSI Application Is Denied?</h2>
<p>You have 60 days from receiving a denial notice to file an appeal, starting with reconsideration and—if needed—a hearing before an administrative law judge.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>Can I apply for SSI online in 2026–2027?</h3>
<p>Only if you are between 18 and 64 years and 10 months old, have never married, have never applied for SSI before, and are filing concurrently with an SSDI claim. Otherwise, call SSA or visit a local office.</p>

<h3>What is the fastest way to apply for SSI?</h3>
<p>Calling 1-800-772-1213 to establish a protective filing date and schedule a phone interview is generally the fastest option if you do not qualify for the online flow.</p>

<h3>Do I need a lawyer to apply for SSI?</h3>
<p>No. You are not required to hire a lawyer or representative to apply for SSI, though some applicants choose representation if appealing a denial.</p>

<h3>Can I apply for SSI and Social Security disability at the same time?</h3>
<p>Yes. Filing for both SSI and SSDI is called a concurrent claim and is common when an SSDI payment would be low enough to qualify for supplemental SSI support.</p>`
  },
  {
    slug: "social-security-fairness-act-wep-gpo-repeal-explained",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate your standard retirement benefit without WEP reductions.",
      },
      {
        href: "/calculators/office-locator",
        label: "Social Security Office Visit Guide",
        description: "Prepare documents if you need to file a new spousal or survivor claim.",
      },
    ],
    title: "Social Security Fairness Act: WEP and GPO Repeal Explained (2026–2027)",
    metaTitle: "WEP and GPO Repeal: Social Security Fairness Act",
    metaDescription: "The Social Security Fairness Act repealed WEP and GPO. See who qualifies, retroactive payment rules, and what to do if you never applied under GPO.",
    excerpt: "The Social Security Fairness Act eliminated WEP and GPO, restoring full benefits to millions of teachers, firefighters, and public servants. Here is what to know in 2026–2027.",
    image: "/images/articles/social-security-fairness-act-wep-gpo-repeal-explained.webp",
    imageAlt: "Balanced pension records and benefit statements illustrate the WEP and GPO repeal.",
    category: "WEP / GPO",
    author: "Amine Saadi",
    date: "2026-07-28",
    lastUpdated: "2026-12-12",
    readTime: "8 min read",
    featured: false,
    content: `<p>The Social Security Fairness Act, signed into law on January 5, 2025, fully repealed the Windfall Elimination Provision (WEP) and Government Pension Offset (GPO) — two rules that had reduced or eliminated Social Security benefits for more than 3 million public employees and their spouses, including teachers, police officers, firefighters, and federal CSRS retirees.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/social-security-fairness-act.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Social Security Fairness Act</a></p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 my-6">
  <p class="font-semibold text-amber-900 mb-1">Quick Answer</p>
  <p class="text-slate-700 text-sm">The Social Security Fairness Act permanently repealed WEP and GPO, restoring full unreduced benefits to public servants with non-covered pensions and their spouses/widows, retroactive to January 2024. If you never applied for spousal or survivor benefits because GPO would have zeroed them out, <strong>you must file a new application with SSA</strong> — benefits do not start automatically without an application.</p>
</div>

<h2>What Were the Windfall Elimination Provision and Government Pension Offset?</h2>
<p>The <strong>Windfall Elimination Provision (WEP)</strong>, enacted in 1983, reduced the personal Social Security retirement or disability benefit of workers who also received a pension from non-covered employment (such as certain state/local jobs or federal Civil Service Retirement System positions).</p>
<p>The <strong>Government Pension Offset (GPO)</strong>, enacted in 1977, reduced Social Security spousal or survivor benefits by two-thirds of a person's non-covered government pension—often wiping out spousal or widow benefits to $0.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://crsreports.congress.gov/" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Congressional Research Service (CRS) Reports</a></p>

<h2>Who Benefits From the WEP and GPO Repeal?</h2>
<table>
  <thead>
    <tr>
      <th>Group</th>
      <th>Affected by</th>
      <th>Status After Repeal</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Teachers, police, firefighters with non-covered state/local pensions</td>
      <td>WEP</td>
      <td>Own Social Security benefit recalculated under standard PIA formula</td>
    </tr>
    <tr>
      <td>Federal employees under CSRS (older system)</td>
      <td>WEP</td>
      <td>Own Social Security benefit recalculated without WEP reduction</td>
    </tr>
    <tr>
      <td>Spouses/widows of workers with non-covered pensions</td>
      <td>GPO</td>
      <td>Spousal or survivor benefit restored, up to the full amount</td>
    </tr>
    <tr>
      <td>Federal employees under FERS (newer system)</td>
      <td>Neither</td>
      <td>Not affected — FERS already pays into Social Security</td>
    </tr>
    <tr>
      <td>Private-sector workers</td>
      <td>Neither</td>
      <td>Not affected — WEP and GPO never applied to private-sector pensions</td>
    </tr>
  </tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/social-security-fairness-act.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Social Security Fairness Act</a></p>

<h2>What Teachers and Public Employees Should Check</h2>
<p>Teaching for a public school does not automatically mean your job was non-covered; coverage varies by state and district. Review your earnings history in your <em>my Social Security</em> account to verify which years paid FICA taxes. Because WEP is repealed, you can estimate your standard retirement benefit using our <a href="/calculators/benefits-estimator" class="underline text-amber-700 font-bold">Social Security Benefits Estimator</a>, which applies SSA's regular PIA bend-point formula without WEP reductions.</p>

<h2>Retroactive Back Pay and Recalculations</h2>
<p>The repeal was retroactive to January 2024. SSA began issuing automated retroactive lump-sum adjustments and higher monthly checks in early 2025, distributing billions of dollars in back pay to affected retirees. Complex cases—such as claims involving foreign pensions or multiple adjustments—require manual review by SSA examiners. Check your <em>my Social Security</em> account or contact SSA directly if you were already receiving benefits and have not received a recalculation notice.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/benefits/retirement/social-security-fairness-act.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Social Security Fairness Act Implementation Updates</a></p>

<h2>What If You Never Applied Because GPO Would Have Zeroed Your Benefit?</h2>
<p>If GPO would have reduced your spousal or survivor benefit to $0 and you never filed an application, <strong>SSA cannot pay you automatically because there is no application on file</strong>. You need to apply directly with SSA.</p>
<p>Keep in mind that standard six-month retroactivity rules generally apply to new retirement or spousal claims filed now, so do not delay contacting SSA. Review eligibility in our <a href="/blog/social-security-spousal-benefits-complete-rules-chart" class="underline text-amber-700 font-bold">Spousal Benefits Chart &amp; Rules Guide</a> and prepare documents using our <a href="/calculators/office-locator" class="underline text-amber-700 font-bold">Office Locator</a>.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>Is the WEP and GPO repeal permanent?</h3>
<p>Yes. The Social Security Fairness Act permanently repealed both the Windfall Elimination Provision and the Government Pension Offset.</p>

<h3>Who is not affected by the WEP and GPO repeal?</h3>
<p>Federal employees under FERS and private-sector workers were never subject to WEP or GPO because they paid FICA Social Security taxes on their earnings.</p>

<h3>How far back do retroactive Social Security Fairness Act payments go?</h3>
<p>For beneficiaries already on SSA's rolls before the repeal, adjustments were retroactive to January 2024. For people filing a brand-new application after the repeal, standard SSA retroactivity limits (generally up to six months for retirement/spousal claims) apply.</p>

<h3>How can I estimate my benefit now that WEP is gone?</h3>
<p>Use your official <em>my Social Security</em> statement or run your covered earnings through our <a href="/calculators/benefits-estimator" class="underline text-amber-700 font-bold">Benefits Estimator</a>, which uses SSA's standard unreduced PIA formula.</p>`
  },
  {
    slug: "social-security-and-401k-how-they-work-together",
    relatedTools: [
      {
        href: "/calculators/tax-calculator",
        label: "Social Security Benefits Tax Calculator",
        description: "See how 401(k) withdrawals affect taxable Social Security benefits.",
      },
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Compare claiming ages while bridging retirement with savings.",
      },
    ],
    title: "Social Security and Your 401(k): How They Work Together (2026–2027)",
    metaTitle: "Social Security and 401(k): 2026–2027 Guide",
    metaDescription: "Learn how Social Security and your 401(k) work together in retirement, including 2026 and 2027 contribution limits ($25,500), RMD rules, and tax planning.",
    excerpt: "Your 401(k) and Social Security interact directly through taxes, withdrawal timing, and Required Minimum Distributions. Here is how to coordinate both in 2026–2027.",
    category: "Retirement Account Comparisons",
    author: "Amine Saadi",
    date: "2026-07-31",
    lastUpdated: "2026-12-12",
    readTime: "8 min read",
    featured: false,
    image: "/images/articles/social-security-and-401k-how-they-work-together.webp",
    imageAlt: "A monthly benefit stream and invested retirement account converge in a retirement income plan.",
    content: `<p>Social Security and a 401(k) work together as two separate but connected pieces of retirement income: Social Security provides an inflation-adjusted monthly baseline, while your 401(k) is a personal savings account you control. How much you withdraw from a traditional 401(k) each year can directly increase how much of your Social Security benefit is taxable, making coordinated planning essential.</p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 my-6">
  <p class="font-semibold text-amber-900 mb-1">Quick Answer</p>
  <p class="text-slate-700 text-sm">Withdrawing from a 401(k) never reduces your Social Security check or triggers the earnings test. However, traditional 401(k) withdrawals count toward IRS "combined income," which can make up to 85% of your Social Security benefits federally taxable.</p>
</div>

<h2>Does a 401(k) Affect Your Social Security Benefit Amount?</h2>
<p>No. Withdrawing money from a 401(k) does not reduce your Social Security benefit, and having a 401(k) balance does not affect eligibility. The Social Security earnings test applies only to <strong>wages from active work</strong> before full retirement age—401(k) distributions are excluded. Check actual work-income rules with our <a href="/calculators/earnings-test" class="underline text-amber-700 font-bold">Earnings Test Calculator</a>.</p>

<h2>Does a 401(k) Make Your Social Security Taxable?</h2>
<p>Indirectly, yes. The IRS calculates taxable Social Security using combined income (AGI + tax-exempt interest + 50% of Social Security benefits). Traditional 401(k) distributions raise your AGI, whereas qualified Roth 401(k) and Roth IRA withdrawals are excluded from combined income entirely. Model your exposure with our <a href="/calculators/tax-calculator" class="underline text-amber-700 font-bold">Social Security Tax Calculator</a>.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.irs.gov/pub/irs-pdf/p915.pdf" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">IRS Publication 915</a></p>

<h2>2026 &amp; 2027 401(k) and IRA Contribution Limits</h2>
<p>On November 12, 2026, the IRS announced higher retirement contribution limits for 2027 alongside the 2026 figures:</p>

<table>
  <thead>
    <tr>
      <th>Contribution Type</th>
      <th>2026 Limit</th>
      <th>2027 Limit</th>
      <th>Who Qualifies</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>401(k) employee deferral</td>
      <td>$24,500</td>
      <td><strong>$25,500</strong></td>
      <td>All 401(k) / 403(b) participants</td>
    </tr>
    <tr>
      <td>401(k) catch-up contribution</td>
      <td>+$8,000 ($32,500 total)</td>
      <td><strong>+$8,500 ($34,000 total)</strong></td>
      <td>Age 50 and older</td>
    </tr>
    <tr>
      <td>401(k) "super" catch-up</td>
      <td>+$11,250 ($35,750 total)</td>
      <td><strong>+$11,750 ($37,250 total)</strong></td>
      <td>Ages 60, 61, 62, and 63</td>
    </tr>
    <tr>
      <td>IRA annual limit</td>
      <td>$7,500 (+$1,100 catch-up)</td>
      <td><strong>$7,500 (+$1,100 catch-up)</strong></td>
      <td>Traditional &amp; Roth IRA savers</td>
    </tr>
  </tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Sources: <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">IRS 2027 Retirement Limits (Nov 12, 2026)</a> &amp; <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">IRS 2026 Limits</a></p>

<p>Note: If your prior-year FICA wages exceeded the SECURE 2.0 threshold ($150,000 for 2026; indexed for inflation), age-50+ catch-up contributions must go into a designated Roth 401(k) account.</p>

<h2>Coordinating 401(k) Withdrawals, RMDs, and Claiming Age</h2>
<p>Because Social Security grows by 8% per year between FRA and age 70, some retirees draw down 401(k) savings in their 60s to delay Social Security. However, once you reach <strong>age 73</strong>, Required Minimum Distributions (RMDs) from traditional 401(k)s become mandatory—and combining large RMDs with a maximized age-70 Social Security check can trigger higher taxable benefit tiers and IRMAA Medicare surcharges. Strategically converting portions to a Roth IRA—or using Qualified Charitable Distributions (QCDs, capped at <strong>$111,000 in 2026</strong> and <strong>$114,000 in 2027</strong> for IRAs at age 70½+)—can help manage that overlap.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>Can I collect Social Security and still contribute to a 401(k)?</h3>
<p>Yes, as long as you have earned income from work. Note that wages before full retirement age are still subject to the Social Security earnings test.</p>

<h3>Does withdrawing from my 401(k) count toward Social Security's earnings test?</h3>
<p>No. Only active wages and net self-employment earnings count toward the earnings test.</p>

<h3>Is a Roth 401(k) better than a traditional 401(k) for Social Security taxes?</h3>
<p>Qualified Roth withdrawals are excluded from the IRS combined-income calculation, making them useful for keeping taxable Social Security lower in retirement.</p>

<h3>At what age do Required Minimum Distributions start?</h3>
<p>RMDs for traditional 401(k) and IRA accounts generally begin at age 73. Roth 401(k) and Roth IRA accounts are not subject to lifetime RMDs for the original owner.</p>`
  },
  {
    slug: "how-to-get-a-replacement-social-security-card",
    relatedTools: [
      {
        href: "/calculators/office-locator",
        label: "Social Security Office Visit Guide",
        description: "Print a checklist of original documents needed for a card replacement.",
      },
    ],
    title: "How to Get a Replacement Social Security Card (2026–2027 Guide)",
    metaTitle: "Replace Your Social Security Card Free (2026–2027)",
    metaDescription: "Learn how to replace a Social Security card free online or in person in 2026–2027: required documents, 10-business-day delivery, and annual limits.",
    excerpt: "Getting a replacement Social Security card is always free and, in most states, can be requested online. Here is who qualifies, what documents are needed, and how long it takes.",
    image: "/images/articles/how-to-get-a-replacement-social-security-card.webp",
    imageAlt: "A secure identity card with a verification shield illustrates replacing a Social Security card.",
    category: "Account & Applications",
    author: "Amine Saadi",
    date: "2026-07-31",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    content: `<p>You can get a replacement Social Security card for free, and in most states you can request it entirely online through your <strong>my Social Security</strong> account. If you don't qualify for the online option, you can apply by mail or in person at a local Social Security office using Form SS-5.</p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 my-6">
  <p class="font-semibold text-amber-900 mb-1">Quick Answer</p>
  <p class="text-slate-700 text-sm">Log in to your <strong>my Social Security</strong> account at ssa.gov to request a free replacement card online if your state participates. Otherwise, complete Form SS-5 and present original identity documents in person or by mail. Cards typically arrive within 10 to 14 business days.</p>
</div>

<h2>Can You Replace a Social Security Card Online?</h2>
<p>In most states and D.C., yes. To use the online option, you must be a U.S. citizen age 18 or older with a U.S. mailing address, hold a valid driver's license or state ID from a participating state (some states accept only a driver's license), and not be requesting a name change or other correction.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/number-card/replace-card" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Replace Your Social Security Card</a></p>

<h2>How to Apply If You Can't Go Online</h2>
<table>
  <thead>
    <tr>
      <th>Application Method</th>
      <th>How to Start</th>
      <th>Documents Required</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Online</strong></td>
      <td>my Social Security account at ssa.gov</td>
      <td>Participating driver's license or state ID (no mailing needed)</td>
    </tr>
    <tr>
      <td><strong>By Mail</strong></td>
      <td>Completed Form SS-5 + original documents</td>
      <td>Original or certified proof of identity and citizenship/immigration status</td>
    </tr>
    <tr>
      <td><strong>In Person</strong></td>
      <td>Local SSA field office appointment</td>
      <td>Same original documents, reviewed on the spot</td>
    </tr>
  </tbody>
</table>
<p>SSA does not accept photocopies or notarized copies—only originals or certified copies from the issuing agency. Find your local office and print a document checklist with our <a href="/calculators/office-locator" class="underline text-amber-700 font-bold">Office Locator</a>.</p>

<h2>Limits, Timing, and Identity Theft</h2>
<ul>
  <li><strong>Delivery time:</strong> Typically 10 to 14 business days by mail (field offices do not print cards on site).</li>
  <li><strong>Replacement limits:</strong> Generally up to 3 cards per year and 10 per lifetime (legal name changes do not count toward the limit).</li>
  <li><strong>Do you need the card?</strong> In most jobs and benefit applications, knowing your number is enough—you may not need a physical card.</li>
  <li><strong>Stolen card:</strong> Report suspected SSN misuse at <a href="https://www.identitytheft.gov/" target="_blank" rel="noopener noreferrer" class="underline">IdentityTheft.gov</a>.</li>
</ul>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>Is it free to replace a Social Security card?</h3>
<p>Yes. SSA never charges a fee to replace a card. Avoid third-party sites that charge processing fees.</p>

<h3>Can I get a replacement card the same day at an SSA office?</h3>
<p>No. Even when applying in person, the physical card is mailed centrally and typically arrives in 10 to 14 business days.</p>

<h3>Do I need my physical card to apply for retirement benefits?</h3>
<p>No. SSA verifies your identity and number in its records when you apply for retirement, disability, or survivor benefits.</p>`
  },
  {
    slug: "is-medicare-only-over-65",
    relatedTools: [
      {
        href: "/calculators/medicare-cost",
        label: "Medicare Cost & IRMAA Calculator",
        description: "Estimate 2026 and 2027 Part B premiums ($209.40 standard in 2027).",
      },
    ],
    title: "Is Medicare Only for People Over 65? Under-65 Eligibility Rules",
    metaTitle: "Medicare Only for Over 65? Under-65 & SSDI Rules",
    metaDescription: "No, Medicare is not only for people over 65. Learn how SSDI recipients, people with ESRD, and ALS patients qualify under 65 and what Part B costs.",
    excerpt: "While most beneficiaries qualify at age 65, Medicare covers millions of Americans under 65 who receive SSDI or have End-Stage Renal Disease (ESRD) or ALS.",
    image: "/images/articles/is-medicare-only-over-65.webp",
    imageAlt: "An age timeline with an earlier eligibility marker illustrates Medicare coverage before age 65.",
    category: "Medicare",
    author: "Amine Saadi",
    date: "2026-08-01",
    lastUpdated: "2026-12-12",
    readTime: "7 min read",
    featured: false,
    content: `<p>No, Medicare is not only for individuals over age 65. Millions of Americans under age 65 qualify for federal Medicare health insurance if they receive Social Security Disability Insurance (SSDI) benefits, or if they have specific medical conditions such as End-Stage Renal Disease (ESRD) or Amyotrophic Lateral Sclerosis (ALS).</p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 my-6">
  <p class="font-semibold text-amber-900 mb-1">Quick Answer</p>
  <p class="text-slate-700 text-sm">You can qualify for Medicare under age 65 if you have been entitled to SSDI payments for 24 months, have ESRD requiring dialysis or a kidney transplant, or have been diagnosed with ALS (which waives the 24-month wait immediately).</p>
</div>

<h2>Who Is Eligible for Medicare Under Age 65?</h2>
<ul>
  <li><strong>Social Security Disability Insurance (SSDI):</strong> Receiving cash disability benefits for 24 months from SSA or the Railroad Retirement Board.</li>
  <li><strong>Amyotrophic Lateral Sclerosis (ALS):</strong> Automatic Medicare starting the first month of SSDI disability entitlement.</li>
  <li><strong>End-Stage Renal Disease (ESRD):</strong> Permanent kidney failure requiring regular dialysis or a kidney transplant, subject to Medicare eligibility rules.</li>
</ul>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.medicare.gov/basics/get-started-with-medicare" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Medicare.gov — Get Started with Medicare</a></p>

<h2>How Does the 24-Month SSDI Waiting Period Work?</h2>
<p>The 24-month countdown starts with your first month of SSDI entitlement (including retroactive months), and Medicare coverage automatically begins in the 25th month. During the waiting period, you can compare employer coverage, COBRA, Medicaid, or Marketplace plans to stay insured.</p>
<p>Once enrolled, most SSDI recipients get premium-free Part A and pay the standard Part B monthly premium (<strong>$202.90 in 2026</strong>; <strong>$209.40 in 2027</strong>), which is deducted from SSDI checks. Estimate your total costs with our <a href="/calculators/medicare-cost" class="underline text-amber-700 font-bold">Medicare Cost Calculator</a>.</p>

<table>
  <thead>
    <tr>
      <th>Qualifying Path Under 65</th>
      <th>Waiting Period Requirement</th>
      <th>Enrollment Method</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>SSDI / Disability Benefits</strong></td>
      <td>24 calendar months of entitlement</td>
      <td>Automatic in the 25th month</td>
    </tr>
    <tr>
      <td><strong>ALS (Lou Gehrig's Disease)</strong></td>
      <td>0 months (waiting period waived)</td>
      <td>Automatic in 1st month of SSDI</td>
    </tr>
    <tr>
      <td><strong>End-Stage Renal Disease (ESRD)</strong></td>
      <td>Usually 4th month of dialysis (earlier for home training/transplant)</td>
      <td>Contact Social Security to apply</td>
    </tr>
  </tbody>
</table>

<h2>Can You Get a Medigap Policy Under Age 65?</h2>
<p>Federal law guarantees Medigap open-enrollment rights at age 65, but rules for under-65 beneficiaries are set by each state. Contact your state insurance department or State Health Insurance Assistance Program (SHIP) to check local under-65 Medigap options, or see our <a href="/blog/medicare-2027-costs-premiums-guide" class="underline text-amber-700 font-bold">2027 Medicare Costs &amp; Premiums Guide</a>.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>Is Medicare only for people over 65?</h3>
<p>No. Under-65 individuals can qualify via 24 months of SSDI entitlement, ALS, or ESRD.</p>

<h3>Does Supplemental Security Income (SSI) qualify you for Medicare under 65?</h3>
<p>No. Receiving SSI alone does not qualify someone under 65 for Medicare; SSI recipients generally qualify for state Medicaid coverage instead.</p>

<h3>Can someone with ALS get Medicare immediately under 65?</h3>
<p>Yes. The 24-month waiting period is waived by law for people with ALS who qualify for SSDI.</p>`
  },
  {
    slug: "highest-social-security-benefit-per-month",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate your personal monthly benefit based on your earnings record.",
      },
      {
        href: "/calculators/break-even",
        label: "Social Security Break-Even Calculator",
        description: "Compare cumulative payouts across claiming ages 62, 67, and 70.",
      },
    ],
    title: "How Much Is the Highest Social Security Payment Per Month? (2027 Update)",
    metaTitle: "Highest Social Security Payment: $5,358/Mo in 2027",
    metaDescription: "The highest Social Security payment reaches $5,358/month in 2027 at age 70 ($4,188 at 67; $3,094 at 62). See the 35-year wage cap rules and who qualifies.",
    primaryKeyword: "highest Social Security benefit",
    secondaryKeywords: ["maximum Social Security benefit", "maximum retirement benefit 2027", "Social Security payment by age", "5,358 Social Security benefit"],
    searchIntent: "Find the 2027 maximum Social Security retirement payment and understand the earnings and claiming-age requirements.",
    excerpt: "The 2027 maximum Social Security retirement benefit is $5,358 a month at age 70 and $4,188 at full retirement age, reserved for workers with 35 years of maximum taxable earnings.",
    image: "/images/articles/highest-social-security-benefit-per-month.webp",
    imageAlt: "A rising monthly benefit chart and highlighted maximum marker illustrate the highest Social Security payments.",
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-08-02",
    lastUpdated: "2026-12-12",
    readTime: "8 min read",
    featured: false,
    content: `<p>The highest possible <strong>Social Security</strong> retirement benefit is <strong>$5,358 per month</strong> in 2027, up from $5,181 in 2026. Reaching that ceiling requires delaying your claim until age 70 and earning at or above the annual Social Security taxable maximum for at least 35 years. Most retirees receive far less — SSA estimates the average retired-worker benefit in January 2027 is roughly <strong>$2,170 per month</strong> after the 3.6% COLA.</p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4">
<p><strong>Quick Answer:</strong> According to SSA's official 2027 maximum-earner examples, a worker retiring in January 2027 with maximum taxable earnings since age 22 can receive <strong>$3,094/month</strong> at age 62 (and 1 month), <strong>$4,188/month</strong> at full retirement age (67), or <strong>$5,358/month</strong> at age 70.</p>
</div>

<h2>What Is the Highest Social Security Payment You Can Get in 2027?</h2>
<p>Because different claiming ages in January 2027 represent workers from different birth cohorts (turning 62, 67, or 70 in early 2027), each cohort has its own wage-indexed PIA and maximum benefit published by the SSA Office of the Chief Actuary. Note that you cannot simply multiply $4,188 by 70% or 124% to match SSA's official maximums, because the age-70 cohort (born 1957) and age-62 cohort (born 1965) have different eligibility-year bend points.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/examplemax.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Workers With Maximum-Taxable Earnings</a> &amp; <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA 2027 COLA Fact Sheet</a></p>

<h2>Maximum Social Security Benefit by Claiming Age (2026 vs. 2027)</h2>
<table>
<thead><tr><th>Claiming Age</th><th>2026 Maximum Benefit</th><th>2027 Maximum Benefit</th></tr></thead>
<tbody>
<tr><td>Age 62 (earliest age)</td><td>$2,969</td><td><strong>$3,094</strong></td></tr>
<tr><td>Full Retirement Age (67)</td><td>$4,152</td><td><strong>$4,188</strong></td></tr>
<tr><td>Age 70 (latest age credits accrue)</td><td>$5,181</td><td><strong>$5,358</strong></td></tr>
</tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/faqs/en/questions/KA-01897.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration — Maximum Retirement Benefit</a></p>

<h2>What Does It Take to Qualify for the Maximum Benefit?</h2>
<h3>1. 35 Years of Maximum Taxable Earnings</h3>
<p>Social Security bases every benefit on your highest 35 years of wage-indexed earnings. To hit the ceiling, each of those 35 years must be at or above that year's <strong>taxable maximum</strong> — <strong>$184,500 in 2026</strong> and <strong>$192,300 in 2027</strong>.</p>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/cbb.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">SSA — Contribution and Benefit Base</a></p>

<h3>2. Waiting Until Age 70 to File</h3>
<p>Even with a perfect 35-year maximum earnings history, filing at age 62 in 2027 caps the check at $3,094/month instead of $5,358/month at age 70 — a difference of over $2,260 every month.</p>

<h2>Maximum Benefit vs. Average Benefit</h2>
<p>Very few retirees collect the maximum. Following the 3.6% 2027 COLA, SSA estimates the average retired-worker benefit increases by about $75/month to roughly <strong>$2,170/month</strong> (up from $2,071 at the start of 2026). Because the Social Security formula is progressive (replacing 90%, 32%, and 15% across AIME bend-point brackets), high earners replace a smaller percentage of their working income.</p>

<h2>How to Get Closer to the Maximum Benefit</h2>
<ul>
<li><strong>Work at least 35 years:</strong> Any missing year counts as $0 in the 35-year average.</li>
<li><strong>Replace low-earning years:</strong> Continuing to work at higher pay drops early low-earning years from your top 35.</li>
<li><strong>Delay filing past full retirement age:</strong> Delayed retirement credits add 8% per year up to age 70.</li>
<li><strong>Check your earnings record:</strong> Fix missing wages on your <em>my Social Security</em> account before claiming.</li>
</ul>
<p>Model your personal earnings history with our <a href="/calculators/benefits-estimator">Benefits Estimator</a>.</p>

<h2>Can Spousal, Survivor, or Disability Benefits Exceed the Retirement Maximum?</h2>
<p>No. A spousal benefit caps at 50% of the worker's PIA, and SSDI cannot exceed the full-retirement-age maximum ($4,188 in 2027) because disability benefits do not earn delayed retirement credits.</p>

<h2>Frequently Asked Questions (FAQ)</h2>

<h3>What is the highest Social Security check anyone can receive in 2027?</h3>
<p>The highest official 2027 Social Security retirement benefit is $5,358 per month for a worker retiring at age 70 with maximum taxable earnings since age 22.</p>

<h3>What income do I need to earn to qualify for the maximum benefit?</h3>
<p>You need earnings at or above each year's taxable maximum across your highest 35 years. The taxable maximum is $184,500 in 2026 and $192,300 in 2027.</p>

<h3>Does waiting past age 70 increase my benefit further?</h3>
<p>No. Delayed retirement credits stop accruing at age 70.</p>

<h3>Is the maximum Social Security benefit taxable?</h3>
<p>Yes, up to 85% of Social Security benefits can be included in federal taxable income depending on household combined income.</p>

<p>For a full breakdown of how claiming ages affect lifetime totals, see our guide on <a href="/blog/social-security-age-62-vs-67-vs-70">Social Security at age 62 vs. 67 vs. 70</a>.</p>`
  },
  {
    slug: "social-security-earnings-test-limit",
    relatedTools: [
      {
        href: "/calculators/earnings-test",
        label: "Social Security Earnings Test Calculator",
        description: "Estimate how work income may affect benefits before full retirement age.",
      },
      {
        href: "/calculators/tax-calculator",
        label: "Social Security Benefits Tax Calculator",
        description: "Estimate how work income and benefits interact under federal tax rules.",
      },
    ],
    title: "Social Security Earnings Test Limit: How Working Affects Benefits (2026–2027)",
    metaTitle: "Social Security Earnings Test Limits: 2026–2027 Rules",
    metaDescription: "See the 2026 ($24,480 / $65,160) and 2027 ($25,560 / $67,920) Social Security earnings-test limits and how withheld benefits are credited back at FRA.",
    excerpt: "Claiming Social Security before Full Retirement Age while working triggers the Retirement Earnings Test. Learn the 2026 and 2027 limits and how withheld checks are restored.",
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-08-19",
    lastUpdated: "2026-12-12",
    updatedDate: "2026-12-12",
    readTime: "7 min read",
    featured: false,
    image: "/images/articles/social-security-earnings-test-limit.webp",
    imageAlt: "Work income bars cross an earnings threshold beside a benefit statement to illustrate the retirement earnings test.",
    primaryKeyword: "social security earnings test limit",
    secondaryKeywords: [
      "social security earnings limit",
      "working while on social security",
      "social security retirement earnings test",
      "how much can you earn while receiving social security",
    ],
    searchIntent: "Informational",
    content: `<p>The <strong>Social Security earnings test limit</strong> is the maximum amount of earned income you can make while receiving Social Security retirement benefits before reaching your <strong>Full Retirement Age (FRA)</strong> without having a portion of your monthly benefit payments temporarily withheld.</p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 my-6">
  <p class="font-semibold text-amber-900 mb-1">Quick Answer</p>
  <p class="text-sm text-amber-800">If you claim Social Security early and continue to work, the Social Security Administration (SSA) temporarily withholds $1 in benefits for every $2 earned above the annual exempt limit ($24,480 in 2026; $25,560 in 2027). In the calendar year you reach Full Retirement Age, a higher limit applies ($65,160 in 2026; $67,920 in 2027), withholding $1 for every $3 over the threshold. Once you hit your FRA, the earnings test ends completely, and SSA recalculates your benefit upward to credit withheld months.</p>
</div>

<h2>What Is the Social Security Retirement Earnings Test?</h2>

<p>The <strong>Retirement Earnings Test (RET)</strong> is a federal provision applied by the Social Security Administration (SSA) to beneficiaries who collect retirement, spousal, or survivor benefits prior to reaching their statutory Full Retirement Age while continuing to receive earned income from employment or self-employment.</p>

<p>The rule applies only to active work income—it does not apply to passive income such as investment dividends, pensions, capital gains, or 401(k) distributions.</p>

<h2>Social Security Earnings Test Thresholds and Rules (2026–2027)</h2>

<div class="overflow-x-auto my-6">
  <table class="w-full text-left border-collapse border border-slate-200 text-sm">
    <thead class="bg-slate-100 text-slate-900">
      <tr>
        <th class="p-3 border border-slate-200">Age Phase</th>
        <th class="p-3 border border-slate-200">2026 Exempt Limit</th>
        <th class="p-3 border border-slate-200">2027 Exempt Limit</th>
        <th class="p-3 border border-slate-200">Withholding Rate</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-200 text-slate-700">
      <tr>
        <td class="p-3 border border-slate-200 font-medium">Under Full Retirement Age for the Entire Year</td>
        <td class="p-3 border border-slate-200">$24,480 / yr<br><span class="text-xs text-slate-500">($2,040 / mo)</span></td>
        <td class="p-3 border border-slate-200 font-semibold text-slate-900">$25,560 / yr<br><span class="text-xs text-slate-500">($2,130 / mo)</span></td>
        <td class="p-3 border border-slate-200">$1 withheld for every $2 earned above threshold</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200 font-medium">Year Reaching Full Retirement Age</td>
        <td class="p-3 border border-slate-200">$65,160 / yr<br><span class="text-xs text-slate-500">($5,430 / mo)</span></td>
        <td class="p-3 border border-slate-200 font-semibold text-slate-900">$67,920 / yr<br><span class="text-xs text-slate-500">($5,660 / mo)</span></td>
        <td class="p-3 border border-slate-200">$1 withheld for every $3 earned above threshold (prior to FRA month)</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200 font-medium">Month Hitting Full Retirement Age &amp; Older</td>
        <td class="p-3 border border-slate-200 font-semibold">No Limit</td>
        <td class="p-3 border border-slate-200 font-semibold text-slate-900">No Limit</td>
        <td class="p-3 border border-slate-200">No benefits withheld, regardless of total wages</td>
      </tr>
    </tbody>
  </table>
</div>

<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.ssa.gov/oact/cola/rtea.html" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Social Security Administration (SSA.gov)</a></p>

<h2>What Counts as Earned Income Under the Earnings Test?</h2>

<p><strong>Income subject to the earnings test includes:</strong></p>
<ul class="list-disc pl-6 space-y-1 text-slate-700 my-4">
  <li>Gross wages from traditional employment (W-2 wages)</li>
  <li>Net earnings from self-employment (Schedule C income)</li>
  <li>Commissions, bonuses, and severance pay earned during the benefit year</li>
</ul>

<p><strong>Income excluded from the earnings test includes:</strong></p>
<ul class="list-disc pl-6 space-y-1 text-slate-700 my-4">
  <li>Investment returns (stock dividends, capital gains, interest)</li>
  <li>Distributions from traditional or Roth IRAs, 401(k)s, and private pensions</li>
  <li>Annuity payouts, disability benefits, and inheritance proceeds</li>
  <li>Unemployment compensation and Workers' Compensation payments</li>
</ul>

<h2>Worked Calculation Example: How Benefits Are Withheld in 2027</h2>

<p>Consider a worker who claims early Social Security in 2027 and receives a monthly benefit of $1,500 ($18,000 annually). They continue working in a consulting role earning $35,000 in gross wages annually.</p>

<ol class="list-decimal pl-6 space-y-2 text-slate-700 my-4">
  <li><strong>Excess Earnings Calculation:</strong> $35,000 total wages − $25,560 exempt limit = $9,440 excess earnings.</li>
  <li><strong>Withholding Penalty Applied:</strong> $1 withheld for every $2 over the threshold ($9,440 ÷ 2 = $4,720 total reduction required).</li>
  <li><strong>Monthly Benefit Adjustment:</strong> Rather than reducing checks fractionally, SSA withholds full monthly checks until the required offset is met. With a $1,500 monthly check, SSA withholds 4 full checks ($6,000 total), returning the remaining $1,280 balance the following year.</li>
</ol>

<p>Test your own wage profile using our free <a href="/calculators/earnings-test">earnings test calculator</a>.</p>

<h2>Do You Permanently Lose Withheld Social Security Benefits?</h2>

<p>Benefits withheld under the Retirement Earnings Test are <strong>not permanently lost</strong>. When you reach your Full Retirement Age, the SSA automatically recalculates your Primary Insurance Amount upward to credit back every full month for which benefits were withheld due to work income.</p>

<h2>Working and Federal Tax on Benefits Are Separate</h2>

<p>The earnings test and federal taxation of Social Security benefits are separate rules. The earnings test uses wages and self-employment income before Full Retirement Age. Federal taxability uses combined income: adjusted gross income, tax-exempt interest, and half of Social Security benefits.</p>

<ul>
  <li><strong>Single filers:</strong> Combined income between $${IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.single.lower.toLocaleString("en-US")} and $${IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.single.upper.toLocaleString("en-US")} may make up to 50% of benefits taxable; above $${IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.single.upper.toLocaleString("en-US")}, up to 85% may be taxable.</li>
  <li><strong>Married filing jointly:</strong> Combined income between $${IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.marriedJoint.lower.toLocaleString("en-US")} and $${IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.marriedJoint.upper.toLocaleString("en-US")} may make up to 50% of benefits taxable; above $${IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.marriedJoint.upper.toLocaleString("en-US")}, up to 85% may be taxable.</li>
</ul>

<p>Use our <a href="/calculators/tax-calculator">Social Security Tax Calculator</a> to estimate the taxable portion of benefits. <a href="${IRS_SOCIAL_SECURITY_TAX_THRESHOLDS.source}" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Source: IRS Publication 915</a>.</p>

<h2>Frequently Asked Questions About the Social Security Earnings Test Limit</h2>

<div class="space-y-6 my-6">
  <div>
    <h3 class="font-semibold text-slate-900">What are the Social Security earnings limits for 2027?</h3>
    <p class="text-slate-700 mt-1">For beneficiaries under Full Retirement Age all year, the 2027 exempt limit is <strong>$25,560</strong> ($2,130/month). For those reaching Full Retirement Age during 2027, the limit is <strong>$67,920</strong> ($5,660/month) for earnings prior to the month FRA is attained.</p>
  </div>
  <div>
    <h3 class="font-semibold text-slate-900">Does the Social Security earnings test apply after Full Retirement Age?</h3>
    <p class="text-slate-700 mt-1">No, the Social Security earnings test stops completely starting the exact month you reach Full Retirement Age. From that month forward, you can earn any amount without benefit withholding.</p>
  </div>
  <div>
    <h3 class="font-semibold text-slate-900">How does SSA know if you earn more than the limit?</h3>
    <p class="text-slate-700 mt-1">The SSA tracks earnings using W-2 forms and IRS tax returns. Beneficiaries should also report projected wage increases promptly to prevent overpayments.</p>
  </div>
  <div>
    <h3 class="font-semibold text-slate-900">Does the earnings limit apply to SSDI or SSI payments?</h3>
    <p class="text-slate-700 mt-1">SSDI and SSI do not use the Retirement Earnings Test; they have separate Substantial Gainful Activity (SGA) limits ($1,770/month non-blind in 2027) and income rules.</p>
  </div>
</div>

<p class="text-sm text-slate-600 italic my-6">This article is for educational purposes only and does not constitute personalized financial, legal, or tax advice. Consult SSA.gov or a licensed financial advisor for guidance specific to your situation.</p>`,
  },
  {
    slug: "social-security-self-employment-tax-guide-2026",
    relatedTools: [
      {
        href: "/calculators/tax-calculator",
        label: "Social Security Benefits Tax Calculator",
        description: "Estimate how much of your Social Security benefits may be taxable.",
      },
    ],
    title: "Self-Employment Tax (2026–2027): Rates, Wage Caps and Worked Example",
    metaTitle: "Self-Employment Tax 2026–2027: Rates & Limits",
    metaDescription: "Review the 15.3% SECA rate, 2026 ($184,500) and 2027 ($192,300) taxable maximums, Schedule SE basics, and a worked $100,000 net-profit example.",
    excerpt: "Self-employed individuals pay 15.3% in SECA tax up to $184,500 in 2026 and $192,300 in 2027. Learn how to calculate net earnings, deduct half, and build work credits.",
    primaryKeyword: "self employment tax social security 2026",
    secondaryKeywords: ["SECA tax rate 2026", "schedule SE tax calculation", "self employed social security credits", "maximum taxable self employment income 2027"],
    searchIntent: "Informational — Calculate / Plan",
    category: "Tax & Income",
    author: "Amine Saadi",
    date: "2026-08-22",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    image: "/images/articles/social-security-self-employment-tax-guide-2026.webp",
    imageAlt: "A self-employment tax worksheet divides earnings into Social Security and Medicare contributions.",
    content: `<p>Self-employed individuals pay the full 15.3% Self-Employed Contributions Act (SECA) tax to fund Social Security and Medicare, according to the Internal Revenue Service (IRS) and the Social Security Administration (SSA). Understanding how Schedule SE calculates net taxable earnings and applies annual wage caps ensures accurate tax reporting while protecting your future retirement benefits.</p>

<div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4">
  <p class="text-sm text-slate-800 font-medium"><strong>At a glance:</strong> The self-employment tax rate is 15.3%. The Social Security taxable maximum is $184,500 in 2026 and $192,300 in 2027. Tax is calculated on 92.35% of net business earnings. See the <a href="#self-employment-example" class="font-semibold underline">worked $100,000 net-profit example</a> below.</p>
  <p class="mt-2 text-xs text-slate-600">Sources: <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" target="_blank" rel="noopener noreferrer" class="underline">IRS self-employment tax rate</a> and <a href="https://www.ssa.gov/oact/cola/" target="_blank" rel="noopener noreferrer" class="underline">SSA taxable maximum</a>.</p>
</div>

<h2>How Self-Employment Tax Works (2026–2027)</h2>
<p>Traditional W-2 employees split Federal Insurance Contributions Act (FICA) taxes evenly with their employers, each paying 7.65%. Self-employed workers—sole proprietors, partners, gig workers, and independent contractors—pay the combined 15.3% total under SECA on net self-employment income of $400 or more.</p>

<table>
  <thead>
    <tr>
      <th>Tax Component</th>
      <th>W-2 Employee Share</th>
      <th>Employer Share</th>
      <th>Self-Employed (SECA) Rate</th>
      <th>2026 / 2027 Income Limit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Social Security (OASDI)</td>
      <td>6.2%</td>
      <td>6.2%</td>
      <td>12.4%</td>
      <td>$184,500 (2026) / <strong>$192,300 (2027)</strong></td>
    </tr>
    <tr>
      <td>Medicare (HI)</td>
      <td>1.45%</td>
      <td>1.45%</td>
      <td>2.9%</td>
      <td>No Limit</td>
    </tr>
    <tr>
      <td><strong>Total Base Rate</strong></td>
      <td><strong>7.65%</strong></td>
      <td><strong>7.65%</strong></td>
      <td><strong>15.3%</strong></td>
      <td>—</td>
    </tr>
  </tbody>
</table>
<p class="text-xs text-slate-400 mt-1">Source: <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" target="_blank" rel="noopener noreferrer" class="underline hover:text-amber-600">Internal Revenue Service (IRS)</a></p>

<h2>Step-by-Step Schedule SE Tax Calculation</h2>
<ol class="list-decimal pl-5 space-y-2 text-slate-700">
  <li><strong>Determine Net Business Income:</strong> Calculate gross business revenues minus allowable business expenses on Schedule C, Schedule F, or Schedule K-1.</li>
  <li><strong>Apply the 92.35% Multiplier:</strong> Multiply net profit by 0.9235 to derive taxable net self-employment earnings.</li>
  <li><strong>Apply Component Rates and Caps:</strong> Multiply net self-employment earnings up to the annual cap ($184,500 in 2026; $192,300 in 2027) by 12.4% for Social Security, and multiply all net earnings by 2.9% for Medicare.</li>
</ol>

<div id="self-employment-example" class="bg-slate-50 border border-slate-200 rounded-lg p-4 my-4">
  <p class="font-bold text-slate-800">Worked Example: $100,000 Net Business Profit (2026 or 2027)</p>
  <ul class="list-disc pl-5 mt-2 space-y-1 text-slate-700">
    <li><strong>Gross Schedule C Net Profit:</strong> $100,000</li>
    <li><strong>Taxable Net Earnings (Step 2):</strong> $100,000 × 0.9235 = $92,350</li>
    <li><strong>Social Security Tax (12.4%):</strong> $92,350 × 0.124 = $11,451.40</li>
    <li><strong>Medicare Tax (2.9%):</strong> $92,350 × 0.029 = $2,678.15</li>
    <li><strong>Total SECA Tax:</strong> $11,451.40 + $2,678.15 = $14,129.55</li>
    <li><strong>Above-the-Line Tax Deduction:</strong> $14,129.55 ÷ 2 = $7,064.78 (deducted on Schedule 1)</li>
  </ul>
</div>

<p>To estimate how federal taxes affect your Social Security retirement benefits, use our <a href="/calculators/tax-calculator">Tax Calculator</a>.</p>

<h2>The 2026 and 2027 Wage Base Cap &amp; Additional Medicare Tax</h2>
<p>Social Security tax applies only up to the annual maximum taxable earnings cap—<strong>$184,500 in 2026</strong> and <strong>$192,300 in 2027</strong>. If you have both a W-2 job and self-employment income, W-2 wages count toward the cap first. An Additional Medicare Tax of 0.9% applies above $200,000 (single) or $250,000 (married filing jointly).</p>

<h2>How Self-Employment Earnings Build Social Security Credits</h2>
<p>Paying self-employment tax directly builds your work record with the SSA. Workers earn one credit for every <strong>$1,890</strong> of net self-employment earnings in 2026 ($7,560 for 4 credits) and every <strong>$1,970</strong> in 2027 ($7,880 for 4 credits). Accumulating 40 credits qualifies you for retirement benefits based on your highest 35 years of indexed earnings.</p>

<h2>Frequently Asked Questions (FAQ)</h2>
<h3>How do I deduct the employer half of self-employment tax?</h3>
<p>You can deduct 50% of your calculated self-employment tax as an above-the-line adjustment to gross income on Schedule 1 (Form 1040), lowering your Adjusted Gross Income even if you take the standard deduction.</p>
<h3>Do I pay self-employment tax if my net earnings are under $400?</h3>
<p>No, self-employment tax is not owed if net earnings from self-employment are below $400 in a tax year.</p>
<h3>How do W-2 wages affect the self-employment tax maximum cap?</h3>
<p>W-2 wages count first toward the annual Social Security cap ($184,500 in 2026; $192,300 in 2027). If W-2 wages reach that cap, self-employment income is exempt from the 12.4% Social Security portion but still owes the 2.9% Medicare tax.</p>`,
  },
  {
    slug: "my-social-security-account-complete-guide",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Test claiming scenarios using the earnings shown in your SSA account.",
      },
      {
        href: "/calculators/office-locator",
        label: "Social Security Office Visit Guide",
        description: "Find an SSA office if you cannot verify your identity online.",
      },
    ],
    title: "My Social Security Account: Setup, Login & Online Tools (2026–2027)",
    metaTitle: "My Social Security Account: Login & Setup (2026–2027)",
    metaDescription: "Learn how to create, access, and manage your my Social Security account using Login.gov or ID.me. Check statements, COLA notices, and replace cards.",
    excerpt: "A complete step-by-step guide on creating, accessing, and navigating your personal my Social Security account online using Login.gov or ID.me.",
    category: "Account & Applications",
    author: "Amine Saadi",
    date: "2026-09-02",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    featured: false,
    image: "/images/articles/my-social-security-account-complete-guide.webp",
    imageAlt: "A secure account dashboard shows benefit estimates, an earnings chart, and an identity shield.",
    primaryKeyword: "my social security",
    secondaryKeywords: [
      "my social security account login",
      "create my social security account",
      "social security statement online",
      "login.gov ssa sign in",
      "id.me social security verification",
    ],
    searchIntent: "Informational and transactional guide explaining how to set up, access, and utilize a personal my Social Security online account.",
    content: `<blockquote class="key-takeaways">
  <h2>⚡ Key Takeaways</h2>
  <p><strong>TL;DR:</strong> Manage your retirement, disability, Medicare, COLA notices, and administrative records online through SSA's secure portal.</p>
  <ul>
    <li><strong>What it is:</strong> A <em>my Social Security</em> account is a free official portal from the SSA allowing U.S. workers and beneficiaries to view earnings histories, check benefit projections, view annual COLA notices, replace cards, and manage direct deposits.</li>
    <li><strong>Sign-in requirement:</strong> SSA requires authentication through a federal Credential Service Provider—either <strong>Login.gov</strong> or <strong>ID.me</strong>—with multi-factor authentication.</li>
    <li><strong>Core Recommendation:</strong> Set up your account early to lock down your identity against fraud, review your annual earnings record for errors, and receive electronic forms without wet-signature mail delays.</li>
  </ul>
</blockquote>

<h2 id="what-is-my-social-security">What Is a my Social Security Account?</h2>

<img src="/images/articles/my-social-security-account-dashboard.webp" alt="A my Social Security dashboard shows benefit estimates, earnings history, and Login.gov or ID.me sign-in options." width="1200" height="675" sizes="(max-width: 768px) 100vw, 768px" loading="lazy" decoding="async" class="mx-auto my-6 rounded-lg shadow-md" />

<p>A personal <strong>my Social Security account</strong> is a secure, official online portal provided by the Social Security Administration (SSA) that lets U.S. citizens and residents aged 18 and older access their Social Security Statement, track benefit claims, estimate future payouts, read digital COLA notices (when opted into paperless alerts prior to SSA's annual November cutoff), and complete self-service requests—including expanded online disability and benefit forms where SSA eliminated wet-signature requirements.</p>

<ul>
  <li><strong>Real-time Statement:</strong> View covered earnings history alongside tailored retirement estimates at ages 62, Full Retirement Age (FRA), and 70.</li>
  <li><strong>Modern Authentication:</strong> SSA retired old username-and-password logins in favor of Login.gov and ID.me to meet federal security standards.</li>
  <li><strong>Annual Earnings Audit:</strong> Uncorrected employer reporting errors on your record directly reduce future monthly benefits, making annual checks vital.</li>
</ul>

<h2 id="how-to-create-account">How to Set Up and Access Your Account</h2>

<ol>
  <li><strong>Visit the Official Portal:</strong> Navigate directly to <a href="https://www.ssa.gov/myaccount/" target="_blank" rel="noopener noreferrer">SSA.gov/myaccount</a> and select "Create an Account" or "Sign In."</li>
  <li><strong>Select a Sign-In Partner:</strong> Choose between <strong>Login.gov</strong> or <strong>ID.me</strong>.</li>
  <li><strong>Verify Your Identity:</strong> Provide your SSN, U.S. mailing address, email, phone number, and photos of a valid government photo ID.</li>
  <li><strong>Set Up Multi-Factor Authentication (MFA):</strong> Link an authenticator app, security key, or SMS/voice code to secure your login.</li>
</ol>

<blockquote class="pro-tip">
  <p><strong>Security Warning:</strong> Always open SSA.gov directly in your browser. Never click login links inside unsolicited texts or emails claiming your benefits are suspended.</p>
</blockquote>

<h2 id="login-gov-vs-id-me">Login.gov vs. ID.me: Key Differences</h2>

<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th>Feature / Metric</th>
      <th>Login.gov</th>
      <th>ID.me</th>
      <th>Core Verdict</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Primary Agency Focus</strong></td>
      <td>Federal government agencies (SSA, OPM, TSA, USAJOBS)</td>
      <td>Federal &amp; state agencies (VA, IRS, state unemployment)</td>
      <td>Both grant full access to SSA account features.</td>
    </tr>
    <tr>
      <td><strong>International Access</strong></td>
      <td>Best for U.S. residents with state-issued photo IDs</td>
      <td>Supports international verification for expats</td>
      <td>ID.me is preferred if living abroad.</td>
    </tr>
    <tr>
      <td><strong>Verification Process</strong></td>
      <td>State ID upload + SSN + phone verification</td>
      <td>Photo ID + selfie scan or live video agent call</td>
      <td>ID.me offers live video agent help if scans fail.</td>
    </tr>
  </tbody>
</table>

<h2 id="frequently-asked-questions">Frequently Asked Questions (FAQ)</h2>

<h3>How do I replace a lost Social Security card through my account?</h3>
<p>Log into your account, navigate to "Replace Your Social Security Card," and submit an online request if your state participates. Most eligible adult U.S. citizens receive replacement cards within 10 to 14 business days. Read our guide on <a href="/blog/how-to-get-a-replacement-social-security-card">how to replace a Social Security card</a>.</p>

<h3>Can I check my estimated monthly benefits online?</h3>
<p>Yes. Your account dashboard provides custom benefit statements detailing monthly payouts at ages 62, FRA, and 70. You can also test scenarios with our <a href="/calculators/benefits-estimator">Social Security Benefits Estimator Calculator</a>.</p>

<h3>Is setting up a my Social Security account free?</h3>
<p>Yes, creating and using a personal my Social Security account is 100% free. SSA never charges fees for account access, benefit estimates, or card replacements.</p>

<h2 id="sources-citations">Sources &amp; Citations</h2>
<ol>
  <li><strong>Social Security Administration (SSA)</strong> — <em>my Social Security Account Overview &amp; Identity Verification Guidelines (<a href="https://www.ssa.gov/myaccount/" target="_blank" rel="noopener noreferrer">SSA.gov/myaccount</a>)</em></li>
  <li><strong>U.S. General Services Administration (GSA)</strong> — <em>Login.gov Identity Proofing Standards (<a href="https://login.gov/" target="_blank" rel="noopener noreferrer">Login.gov</a>)</em></li>
</ol>`,
  },
  {
    slug: "social-security-cola",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "See how a 3.6% COLA changes your benefit estimate.",
      },
      {
        href: "/calculators/medicare-cost",
        label: "Medicare Cost & IRMAA Calculator",
        description: "Compare the $209.40 2027 Part B premium against your COLA increase.",
      },
    ],
    title: "What Is Social Security COLA? How It Works (2026–2027)",
    metaTitle: "What Does Social Security COLA Mean? How It Works",
    metaDescription: "Learn what COLA means, how SSA uses CPI-W to set the 3.6% 2027 Social Security COLA, and how Medicare Part B ($209.40) affects your net increase.",
    excerpt: "SSA announced a 3.6% Social Security COLA for 2027, up from 2.8% in 2026. Learn how SSA calculates COLA using CPI-W and how to estimate your net increase.",
    category: "COLA Updates",
    author: "Amine Saadi",
    date: "2026-09-02",
    lastUpdated: "2026-12-12",
    updatedDate: "2026-12-12",
    readTime: "10 min read",
    featured: false,
    image: "/images/articles/social-security-cola.webp",
    imageAlt: "An inflation trend and adjusted benefit line illustrate how the Social Security COLA works.",
    primaryKeyword: "social security cola",
    secondaryKeywords: [
      "social security cola 2026",
      "social security cola 2027",
      "2027 social security increase",
      "social security cost of living adjustment",
      "how is social security cola calculated",
      "social security inflation adjustment",
      "social security cola history",
    ],
    searchIntent: "Informational",
    content: `<div class="my-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
<p class="m-0 text-sm leading-6 text-emerald-950"><strong>Quick answer:</strong> COLA means cost-of-living adjustment. Each January, the Social Security Administration (SSA) applies the annual adjustment to benefits using the Consumer Price Index for Urban Wage Earners and Clerical Workers (CPI-W). For benefits payable in January 2027, the official COLA is <strong>3.6%</strong>. The adjustment applies to your gross benefit before deductions such as the 2027 Medicare Part B standard premium ($209.40/month).</p>
</div>
<p class="mt-2 text-sm font-semibold text-slate-700">See your own dollar increase and the 2027 earnings limits below.</p>
<p class="text-sm text-slate-700">For the full 2027 announcement and limits, read our <a href="/blog/cola-updates" class="font-semibold underline">2027 Social Security COLA update</a>.</p>

<p><strong>TL;DR:</strong></p>
<ul>
  <li><strong>Main finding:</strong> The Social Security cost-of-living adjustment (COLA) is an annual benefit increase tied by law to inflation measured by the CPI-W.</li>
  <li><strong>2026 COLA:</strong> Social Security and SSI benefits increased by <strong>2.8%</strong> in January 2026 (about $56/month average retirement increase).</li>
  <li><strong>2027 COLA:</strong> SSA announced a <strong>3.6%</strong> COLA for 2027 on October 14, 2026. The increase applies to Social Security benefits payable in January 2027 (and SSI starting December 31, 2026), adding about <strong>$75 per month</strong> to the average retirement benefit.</li>
</ul>

<h2>Table of Contents</h2>
<ul>
  <li><a href="#what-is-social-security-cola">What is Social Security COLA?</a></li>
  <li><a href="#how-is-cola-calculated">How is Social Security COLA calculated?</a></li>
  <li><a href="#how-much-is-cola-2026">2026 vs. 2027 COLA figures</a></li>
  <li><a href="#2027-cola">What the 3.6% 2027 COLA means after Medicare Part B</a></li>
  <li><a href="#historical-cola">Recent Social Security COLA history</a></li>
  <li><a href="#how-cola-affects-benefits">How does COLA affect your Social Security benefit?</a></li>
  <li><a href="#cola-vs-inflation">Social Security COLA vs. inflation</a></li>
  <li><a href="#faqs">Frequently Asked Questions</a></li>
</ul>

<h2 id="what-is-social-security-cola">What is Social Security COLA?</h2>

<img src="/images/articles/social-security-cola-household-costs.webp" alt="A household price trend and adjusted benefit line illustrate how Social Security adjustments respond to inflation." width="1200" height="675" sizes="(max-width: 768px) 100vw, 768px" loading="lazy" decoding="async" />

<p><strong>Direct answer:</strong> Social Security COLA, or cost-of-living adjustment, is the annual percentage increase applied to Social Security and Supplemental Security Income benefits to help protect purchasing power from inflation. Federal law ties the COLA to changes in the Consumer Price Index for Urban Wage Earners and Clerical Workers (CPI-W), published by the Bureau of Labor Statistics (BLS).</p>

<p>Automatic Social Security COLAs began in 1975. Before that change, benefit increases required special legislation from Congress.</p>

<h2 id="how-is-cola-calculated">How is Social Security COLA calculated?</h2>

<img src="/images/articles/social-security-cola-calculation-process.webp" alt="A four-stage diagram shows July-to-September CPI-W readings averaged and compared with the prior COLA baseline." width="1200" height="675" sizes="(max-width: 768px) 100vw, 768px" loading="lazy" decoding="async" />

<p>The calculation uses CPI-W data for July, August, and September and compares the third-quarter average with the applicable comparison-year third-quarter average:</p>

<ol>
  <li><strong>Collect July, August, and September CPI-W data:</strong> These complete the three-month third-quarter (Q3) measurement period.</li>
  <li><strong>Calculate the third-quarter average:</strong> SSA averages the three Q3 CPI-W index readings.</li>
  <li><strong>Compare the averages:</strong> The current Q3 average is compared with the Q3 average from the last year in which a COLA took effect.</li>
  <li><strong>Apply the statutory adjustment:</strong> The percentage increase is rounded to the nearest tenth of a percent (or 0.0% if negative).</li>
</ol>

<blockquote>
  <strong>Key warning:</strong> Do not calculate the Social Security COLA using the CPI-U headline inflation rate or a single month's inflation figure. The statutory calculation specifically uses Q3 CPI-W data.
</blockquote>

<h2 id="how-much-is-cola-2026">2026 vs. 2027 COLA Figures</h2>

<table>
  <thead>
    <tr>
      <th>Measure</th>
      <th>2026 Figure</th>
      <th>2027 Figure</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Social Security COLA</strong></td>
      <td>2.8%</td>
      <td><strong>3.6%</strong></td>
    </tr>
    <tr>
      <td><strong>Average retirement benefit increase</strong></td>
      <td>About $56/month</td>
      <td><strong>About $75/month</strong></td>
    </tr>
    <tr>
      <td><strong>Average retired-worker benefit after COLA</strong></td>
      <td>$2,071/month</td>
      <td><strong>About $2,170/month</strong></td>
    </tr>
    <tr>
      <td><strong>SSI maximum for an individual</strong></td>
      <td>$994/month</td>
      <td><strong>$1,029/month</strong></td>
    </tr>
  </tbody>
</table>

<h2 id="2027-cola">What the 3.6% 2027 COLA Means After Medicare Part B</h2>

<p><strong>The official 2027 Social Security COLA is 3.6%</strong>, announced on October 14, 2026. The increase begins with benefits payable in January 2027 for nearly 72 million Social Security beneficiaries, and SSI payments rise starting December 31, 2026.</p>

<p>For a $2,000 monthly gross benefit, a 3.6% COLA adds $72 (to $2,072). However, if your Medicare Part B premium is deducted from Social Security, CMS finalized the 2027 standard Part B premium at <strong>$209.40/month</strong> (+$6.50 over 2026's $202.90). Subtracting that $6.50 increase leaves a net monthly gain of roughly $65.50 on a $2,000 check (or roughly $68.50 on an average $75 raise).</p>

<h2 id="historical-cola">Recent Social Security COLA History (First Paid in January)</h2>

<table>
  <thead>
    <tr>
      <th>Year First Paid (January)</th>
      <th>Social Security COLA</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>2021</td><td>1.3%</td></tr>
    <tr><td>2022</td><td>5.9%</td></tr>
    <tr><td>2023</td><td>8.7%</td></tr>
    <tr><td>2024</td><td>3.2%</td></tr>
    <tr><td>2025</td><td>2.5%</td></tr>
    <tr><td>2026</td><td>2.8%</td></tr>
    <tr><td><strong>2027</strong></td><td><strong>3.6%</strong></td></tr>
  </tbody>
</table>

<h2 id="how-cola-affects-benefits">How Does COLA Affect Unclaimed Future Benefits?</h2>

<p>For people who have not claimed retirement benefits yet, annual COLAs are still automatically applied to your Primary Insurance Amount starting with the year you turn 62. You do not lose COLAs by delaying retirement until FRA or age 70—in fact, delayed retirement credits compound on top of those annual COLA increases.</p>

<h2 id="cola-vs-inflation">Social Security COLA vs. Inflation: Are They the Same?</h2>

<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Social Security COLA</th>
      <th>General Inflation Measures</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Primary measure</strong></td>
      <td>CPI-W (urban wage earners &amp; clerical workers)</td>
      <td>Often CPI-U (all urban consumers) or PCE</td>
    </tr>
    <tr>
      <td><strong>Calculation period</strong></td>
      <td>Third-quarter (Q3) year-over-year comparison</td>
      <td>Monthly or annual comparisons</td>
    </tr>
    <tr>
      <td><strong>Authority</strong></td>
      <td>Social Security Act and SSA</td>
      <td>Bureau of Labor Statistics / BEA</td>
    </tr>
  </tbody>
</table>

<h2 id="faqs">Frequently Asked Questions (FAQ)</h2>

<h3>What is the Social Security COLA for 2026 and 2027?</h3>
<p>The 2026 Social Security COLA was 2.8%, and the official 2027 COLA is <strong>3.6%</strong>, announced by SSA on October 14, 2026 for benefits payable starting January 2027.</p>

<h3>How is the Social Security COLA calculated?</h3>
<p>The COLA is based on the percentage increase in the average CPI-W for the third quarter (July–September) compared with the third-quarter average from the last year a COLA took effect.</p>

<h3>When does the 2027 Social Security COLA take effect?</h3>
<p>It applies to Social Security benefits payable in January 2027 and SSI payments issued starting December 31, 2026.</p>

<h3>Does SSI receive the Social Security COLA?</h3>
<p>Yes. For 2027, the 3.6% COLA increases the maximum federal SSI payment to $1,029 per month for an eligible individual and $1,544 for an eligible couple.</p>

<h3>How do I estimate my net 2027 increase?</h3>
<p>Multiply your current gross monthly benefit by 0.036, then subtract any increase in your Medicare Part B premium ($6.50/month for standard Part B in 2027) and any tax withholding.</p>

<h2>Sources &amp; Citations</h2>
<ol>
  <li><strong>Social Security Administration (SSA)</strong> — <em>Cost-of-Living Adjustment (COLA) Information &amp; 2027 Fact Sheet (<a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer">SSA.gov</a>)</em></li>
  <li><strong>Centers for Medicare &amp; Medicaid Services (CMS)</strong> — <em>2027 Medicare Parts A &amp; B Premiums and Deductibles Fact Sheet (<a href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles" target="_blank" rel="noopener noreferrer">CMS.gov</a>)</em></li>
</ol>

<p><strong>Disclaimer:</strong> This article is for general educational purposes and does not constitute individualized financial, tax, or claiming advice.</p>`,
  },
  {
    slug: "social-security-whats-really-changing-in-2027",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate your 2027 monthly retirement benefit across claiming ages.",
      },
      {
        href: "/calculators/earnings-test",
        label: "Social Security Earnings Test Calculator",
        description: "Model the new $25,560 and $67,920 2027 earnings limits.",
      },
      {
        href: "/calculators/medicare-cost",
        label: "Medicare Cost & IRMAA Calculator",
        description: "Check 2027 Part B ($209.40) and IRMAA brackets.",
      },
    ],
    title: "Social Security 2027: Every Official Change to Benefits, COLA, Medicare & Taxes",
    metaTitle: "Social Security 2027: COLA, Medicare & Tax Changes",
    metaDescription: "Complete 2027 Social Security guide: 3.6% COLA, $192,300 wage cap, $25,560/$67,920 earnings limits, $209.40 Medicare Part B, and Public Law 119-144.",
    excerpt: "A complete breakdown of official 2027 Social Security changes: 3.6% COLA, FRA hitting 67 for 1960 births, $192,300 taxable max, $209.40 Medicare Part B, and Public Law 119-144.",
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-10-14",
    lastUpdated: "2026-12-12",
    updatedDate: "2026-12-12",
    readTime: "16 min read",
    featured: true,
    image: "/images/articles/social-security-whats-really-changing-in-2027.webp",
    imageAlt: "Four illustrated panels summarize retirement, health care, tax, and payment changes for 2027.",
    primaryKeyword: "social security 2027",
    secondaryKeywords: [
      "2027 social security cola",
      "full retirement age 2027",
      "social security tax limit 2027",
      "social security earnings test 2027",
      "maximum social security benefit 2027",
    ],
    searchIntent: "Informational",
    content: `<h2>Social Security 2027: Every Official Update in One Place</h2><p>Starting January 2027, millions of American workers, retirees, and beneficiaries face several official updates across Social Security, SSI, and Medicare. Understanding how <strong>Social Security 2027</strong> changes interact—including the 3.6% COLA, higher taxable wage caps, updated earnings-test exemptions, and the new $209.40 Medicare Part B premium—helps you budget accurately and choose the best time to claim.</p>
<div class="key-takeaways-box">
  <h3>⚡ Key Takeaways / Executive Summary</h3>
  <ul>
    <li><strong>3.6% COLA Increase:</strong> Social Security benefits rise 3.6% in January 2027 (+$75/month average retirement increase; SSI increases start December 31, 2026).</li>
    <li><strong>Full Retirement Age Reaches 67:</strong> Anyone born in 1960 reaches Full Retirement Age (67) in 2027, completing the 1983 schedule. Public Law 119-144 (signed Nov. 20, 2026) also directs SSA to rename FRA to "standard monthly benefit age" by November 2027.</li>
    <li><strong>Taxable Maximum Rises to $192,300:</strong> Up from $184,500 in 2026; work credits rise to $1,970 per credit.</li>
    <li><strong>Medicare Part B Finalized at $209.40:</strong> CMS set the 2027 standard Part B premium at $209.40/month (+$6.50 over 2026) and the Part B deductible at $292.</li>
    <li><strong>Core Action Step:</strong> Use our <a href="/calculators/benefits-estimator">Social Security Benefits Estimator</a> and view all parameters on our <a href="/social-security-2027-numbers">2027 Social Security Numbers table</a>.</li>
  </ul>
</div>
<hr />
<h3>Table of Contents</h3>
<ul>
  <li><a href="#section-1">1. What Is Changing for Social Security in 2027?</a></li>
  <li><a href="#section-2">2. Cost-of-Living Adjustment (3.6% COLA)</a></li>
  <li><a href="#section-3">3. Full Retirement Age (67) &amp; Public Law 119-144</a></li>
  <li><a href="#section-4">4. Taxable Maximum ($192,300) &amp; Work Credits ($1,970)</a></li>
  <li><a href="#section-5">5. Claiming at 62 vs. 67 vs. 70</a></li>
  <li><a href="#section-6">6. 2027 Retirement Earnings Test Limits ($25,560 / $67,920)</a></li>
  <li><a href="#section-7">7. Maximum Social Security Benefits in 2027</a></li>
  <li><a href="#section-8">8. Spousal, Survivor &amp; WEP/GPO Updates</a></li>
  <li><a href="#section-9">9. Federal Benefit Taxation &amp; $6,000 Senior Deduction</a></li>
  <li><a href="#section-10">10. SSI &amp; SSDI Updates ($1,029 SSI / $1,770 SGA)</a></li>
  <li><a href="#section-11">11. 2027 Medicare Part B ($209.40) &amp; Part D ($2,400 Cap)</a></li>
  <li><a href="#section-12">12. Frequently Asked Questions (FAQ)</a></li>
</ul>
<hr />
<h2 id="section-1">1. What Is Changing for Social Security in 2027?</h2>
<p>Every major Social Security index adjusts in 2027 to reflect national wage growth and inflation. Workers born in 1960 also turn 67 in 2027, marking the final step of the Full Retirement Age phase-in passed in 1983. Meanwhile, CMS finalized 2027 Medicare premiums on November 17, 2026, and Congress enacted the Claiming Age Clarity Act on November 20, 2026.</p>

<h2 id="section-2">2. Cost-of-Living Adjustment (3.6% COLA)</h2>
<p>Announced on October 14, 2026 using Q3 CPI-W data, the <strong>official 2027 COLA is 3.6%</strong>. Payments rise in January 2027 for nearly 72 million Social Security beneficiaries (and December 31, 2026 for SSI recipients). SSA estimates the average retired-worker check increases by about <strong>$75/month</strong> to roughly $2,170/month before Medicare deductions. Read more in our <a href="/blog/social-security-cola">Social Security COLA guide</a>.</p>

<h2 id="section-3">3. Full Retirement Age (67) &amp; Public Law 119-144</h2>
<p>People born between January 2, 1960 and January 1, 1961 reach Full Retirement Age (<strong>67</strong>) in 2027. Claiming early at age 62 locks in a permanent 30% reduction; delaying until age 70 adds 8% per year up to 124% of PIA.</p>
<p>Additionally, President Trump signed the <strong>Claiming Age Clarity Act (H.R. 5284 / Public Law 119-144)</strong> on November 20, 2026. SSA has until November 20, 2027 to update its publications and website—renaming "early eligibility age" (62) to <strong>minimum monthly benefit age</strong>, "full retirement age" (67) to <strong>standard monthly benefit age</strong>, and age 70 to <strong>maximum monthly benefit age</strong>. Ages and dollar payouts do not change. See our <a href="/blog/social-security-full-retirement-age-2027">2027 Full Retirement Age chart</a>.</p>

<h2 id="section-4">4. Taxable Maximum ($192,300) &amp; Work Credits ($1,970)</h2>
<p>In 2027, the Social Security taxable maximum (contribution and benefit base) rises to <strong>$192,300</strong>, up from $184,500 in 2026. Workers and employers each pay 6.2% OASDI tax up to that ceiling (12.4% for self-employed individuals). One Social Security work credit in 2027 requires <strong>$1,970</strong> in covered earnings ($7,880 for the maximum four credits).</p>

<h2 id="section-5">5. Claiming at 62 vs. 67 vs. 70</h2>
<table>
  <thead>
    <tr>
      <th>Claiming Age</th>
      <th>Benefit Percentage of PIA</th>
      <th>Monthly Benefit ($2,000 PIA)</th>
      <th>Core Trade-off</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Age 62</strong></td><td>70.0%</td><td>$1,400</td><td>Immediate income, permanent 30% cut</td></tr>
    <tr><td><strong>Age 67 (FRA)</strong></td><td>100.0%</td><td>$2,000</td><td>Full unreduced PIA; earnings test ends</td></tr>
    <tr><td><strong>Age 70</strong></td><td>124.0%</td><td>$2,480</td><td>Maximum delayed credits (+24% over FRA)</td></tr>
  </tbody>
</table>
<p>Compare cumulative lifetime totals in our <a href="/blog/social-security-age-62-vs-67-vs-70">Age 62 vs. 67 vs. 70 Analysis</a>.</p>

<h2 id="section-6">6. 2027 Retirement Earnings Test Limits ($25,560 / $67,920)</h2>
<ol>
  <li><strong>Under FRA All of 2027:</strong> You can earn up to <strong>$25,560/year</strong> ($2,130/month) before SSA withholds $1 in benefits for every $2 earned above the limit.</li>
  <li><strong>Reaching FRA During 2027:</strong> You can earn up to <strong>$67,920/year</strong> ($5,660/month) in the months before your FRA month, with $1 withheld for every $3 earned above the limit.</li>
  <li><strong>Month Reaching FRA &amp; Beyond:</strong> No earnings limit applies, and withheld benefits are credited back via a monthly recalculation at FRA.</li>
</ol>
<p>Test your numbers with our <a href="/calculators/earnings-test">Earnings Test Calculator</a>.</p>

<h2 id="section-7">7. Maximum Social Security Benefits in 2027</h2>
<p>For career top earners retiring in January 2027 who paid payroll taxes at or above the taxable maximum since age 22, SSA's official 2027 maximum monthly benefits are <strong>$3,094</strong> at age 62 (and 1 month), <strong>$4,188</strong> at Full Retirement Age (67), and <strong>$5,358</strong> at age 70. Read our <a href="/blog/highest-social-security-benefit-per-month">Highest Social Security Benefit guide</a>.</p>

<h2 id="section-8">8. Spousal, Survivor &amp; WEP/GPO Updates</h2>
<p>Spouses can claim up to 50% of a partner's PIA at FRA (reduced if claimed early, with no delayed credits past FRA). Survivors can claim 71.5% at age 60 up to 100% at survivor FRA. Public servants previously penalized by WEP or GPO now receive full unreduced benefits following the 2025 Social Security Fairness Act repeal. Explore our <a href="/blog/social-security-spousal-benefits-complete-rules-chart">Spousal Benefits Chart</a> and <a href="/blog/social-security-fairness-act-wep-gpo-repeal-explained">WEP/GPO Repeal Guide</a>.</p>

<h2 id="section-9">9. Federal Benefit Taxation &amp; $6,000 Senior Deduction</h2>
<p>Federal Social Security tax thresholds remain fixed at $25,000/$34,000 (single) and $32,000/$44,000 (married filing jointly), meaning up to 85% of benefits may be included in taxable income. However, for tax years 2025–2028, eligible taxpayers age 65 and older can claim an extra <strong>$6,000 senior deduction</strong> ($12,000 for married couples filing jointly if both are 65+, subject to MAGI phaseouts starting at $75,000/$150,000). Model your taxable benefit share with our <a href="/calculators/tax-calculator">Social Security Tax Calculator</a>.</p>

<h2 id="section-10">10. SSI &amp; SSDI Updates ($1,029 SSI / $1,770 SGA)</h2>
<ul>
  <li><strong>SSI Federal Payment Standard:</strong> Rises to <strong>$1,029/month</strong> (individual) and <strong>$1,544/month</strong> (couple), starting December 31, 2026. Resource caps stay at $2,000 / $3,000.</li>
  <li><strong>SSDI Substantial Gainful Activity (SGA):</strong> Rises to <strong>$1,770/month</strong> (non-blind) and <strong>$2,950/month</strong> (blind).</li>
  <li><strong>Trial Work Period (TWP):</strong> Rises to <strong>$1,270/month</strong>.</li>
</ul>
<p>See our <a href="/blog/ssi-payment-amounts-2027">2027 SSI Payment Amounts guide</a> for payment dates and examples.</p>

<h2 id="section-11">11. 2027 Medicare Part B ($209.40) &amp; Part D ($2,400 Cap)</h2>
<p>On November 17, 2026, CMS set the 2027 standard Medicare Part B premium at <strong>$209.40/month</strong> (+$6.50 from 2026's $202.90) and the Part B annual deductible at <strong>$292</strong>. The Part A hospital deductible rises to <strong>$1,776</strong>, while the Part D prescription out-of-pocket cap increases to <strong>$2,400</strong> (with IRMAA thresholds starting at $112,000 single / $224,000 joint). Estimate your 2027 healthcare costs with our <a href="/calculators/medicare-cost">Medicare Cost Calculator</a>.</p>

<h2 id="section-12">12. Frequently Asked Questions (FAQ)</h2>
<h3>What is the Social Security COLA for 2027?</h3>
<p>The official 2027 COLA is 3.6%, announced by SSA on October 14, 2026 for benefits payable in January 2027.</p>
<h3>What is the Full Retirement Age for someone turning 62 in 2027?</h3>
<p>For anyone turning 62 in 2027 (born in 1965), Full Retirement Age is 67. Filing at 62 permanently reduces your monthly PIA by 30%.</p>
<h3>Will Social Security run out of money in 2027?</h3>
<p>No. The 2026 Trustees Report projects the retirement and survivors fund (OASI) can pay 100% of scheduled benefits until Q4 2032 (combined funds until 2034) absent Congressional action, after which ongoing payroll taxes would cover roughly 78% (OASI) or 83% (combined) of scheduled benefits.</p>
<hr />
<h3>Sources &amp; Citations</h3>
<ol>
  <li><a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer">Social Security Administration (SSA)</a> — 2027 Cost-of-Living Adjustment Fact Sheet</li>
  <li><a href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles" target="_blank" rel="noopener noreferrer">Centers for Medicare &amp; Medicaid Services (CMS)</a> — 2027 Medicare Parts A &amp; B Premiums and Deductibles</li>
  <li><a href="https://www.ssa.gov/news/en/press/releases/2026-06-09.html" target="_blank" rel="noopener noreferrer">Social Security Administration</a> — 2026 Trustees Report Summary</li>
</ol>
<p><em>Disclaimer: This article is for general educational purposes only and does not constitute financial, tax, or legal advice. Confirm official figures at SSA.gov and Medicare.gov.</em></p>`,
  },
  {
    slug: "social-security-full-retirement-age-2027",
    relatedTools: [
      {
        href: "/calculators/retirement-age",
        label: "Full Retirement Age Calculator",
        description: "Find your full retirement age from your birth year.",
      },
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate monthly benefits using your earnings and claiming age.",
      },
    ],
    title: "Social Security Full Retirement Age in 2027: Chart by Birth Year",
    metaTitle: "Social Security Full Retirement Age 2027 (Chart)",
    metaDescription: "Full retirement age is 67 for anyone born in 1960 or later. See the FRA chart by birth year, 2027 earnings limits ($67,920), and Public Law 119-144.",
    excerpt: "Full retirement age is 67 for anyone born in 1960 or later, and 2027 is the first year that group reaches it. Here is the chart by birth year and what it means for your benefit.",
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-11-13",
    lastUpdated: "2026-12-12",
    readTime: "8 min read",
    image: "/images/articles/social-security-full-retirement-age-2027.webp",
    imageAlt: "A birth-year timeline and retirement-age marker illustrate full retirement age in 2027.",
    primaryKeyword: "social security full retirement age 2027",
    secondaryKeywords: ["full retirement age chart", "what is my full retirement age", "full retirement age by birth year", "FRA 67 born 1960", "standard monthly benefit age"],
    searchIntent: "Find my full retirement age, learn whether it changes in 2027, and see how claiming before or after it changes my monthly benefit.",
    content: `<h2>Your Full Retirement Age in One Paragraph</h2>
<p>Your <strong>full retirement age (FRA)</strong> is <strong>67 if you were born in 1960 or later</strong>, and <strong>66 if you were born from 1943 through 1954</strong>. If you were born from 1955 through 1959, it falls in between: 66 and 2 months for 1955, rising by two months each birth year to 66 and 10 months for 1959. <strong>2027 does not raise the age.</strong> It is the first year that people born in 1960 reach 67, completing the schedule Congress set in 1983.</p>

<h2>Full Retirement Age Chart by Birth Year</h2>
<table>
<thead><tr><th>Birth year</th><th>Full retirement age</th><th>Months before FRA at 62</th><th>Reduction if you claim at 62</th><th>Share of your full benefit at 62</th><th>Share at 70</th></tr></thead>
<tbody>
<tr><td>1943–1954</td><td>66</td><td>48</td><td>25.00%</td><td>75.00%</td><td>132.00%</td></tr>
<tr><td>1955</td><td>66 and 2 months</td><td>50</td><td>25.83%</td><td>74.17%</td><td>130.67%</td></tr>
<tr><td>1956</td><td>66 and 4 months</td><td>52</td><td>26.67%</td><td>73.33%</td><td>129.33%</td></tr>
<tr><td>1957</td><td>66 and 6 months</td><td>54</td><td>27.50%</td><td>72.50%</td><td>128.00%</td></tr>
<tr><td>1958</td><td>66 and 8 months</td><td>56</td><td>28.33%</td><td>71.67%</td><td>126.67%</td></tr>
<tr><td>1959</td><td>66 and 10 months</td><td>58</td><td>29.17%</td><td>70.83%</td><td>125.33%</td></tr>
<tr><td>Jan 1, 1960</td><td>66 and 10 months (1959 rules)</td><td>58</td><td>29.17%</td><td>70.83%</td><td>125.33%</td></tr>
<tr><td><strong>Jan 2, 1960 or later</strong></td><td><strong>67</strong></td><td><strong>60</strong></td><td><strong>30.00%</strong></td><td><strong>70.00%</strong></td><td><strong>124.00%</strong></td></tr>
</tbody>
</table>
<p><strong>Born on January 1?</strong> SSA treats you as born in the previous year, so someone born on January 1, 1960 uses the 1959 row (66 and 10 months, reaching FRA in November 2026), while someone born on January 1, 1961 reaches age 67 in December 2027. More broadly, anyone born on the 1st of any month reaches a given age on the last day of the prior month.</p>

<h2>What Actually Changes in 2027</h2>
<p>People search for "2027 full retirement age" because 2027 is a milestone, not because the age increases beyond 67:</p>
<ul>
<li>The 1983 Social Security amendments raised FRA gradually from 65 to 67.</li>
<li>Workers born between January 2, 1960 and January 1, 1961 reach age 67 in 2027.</li>
<li>From 2027 onward, every new cohort reaching FRA has an FRA of 67.</li>
</ul>
<p><strong>Will FRA go up again?</strong> Not under current law. If you were born in 1960 or later, plan around age 67.</p>

<h2>New Official Name: "Standard Monthly Benefit Age" (Public Law 119-144)</h2>
<p>On <strong>November 20, 2026</strong>, the <strong>Claiming Age Clarity Act (H.R. 5284)</strong> was signed into law as <strong>Public Law 119-144</strong>. The law requires SSA to update its terminology across rules, notices, and ssa.gov within one year of enactment (by November 20, 2027):</p>
<table>
<thead><tr><th>Traditional Term</th><th>New Law Term (Public Law 119-144)</th></tr></thead>
<tbody>
<tr><td>Early eligibility age (62)</td><td>Minimum monthly benefit age</td></tr>
<tr><td>Full retirement age / normal retirement age</td><td>Standard monthly benefit age</td></tr>
<tr><td>Delayed retirement credit age (70)</td><td>Maximum monthly benefit age</td></tr>
</tbody>
</table>
<p>This is a <strong>terminology change only</strong>. Public Law 119-144 does not change any claiming ages, percentage reductions, delayed credits, or dollar amounts. View the legislation history on <a href="https://www.congress.gov/bill/119th-congress/house-bill/5284" target="_blank" rel="noopener noreferrer">Congress.gov</a>.</p>

<h2>How to Find Your Exact Full Retirement Age</h2>
<ol>
<li><strong>Find your birth year</strong> in the chart above (remembering the January 1 rule).</li>
<li><strong>Add the FRA to your birthday.</strong> For example, if you were born March 15, 1960, your FRA of 67 arrives in March 2027.</li>
<li><strong>Check SSA's record</strong> on your <a href="/blog/my-social-security-account-complete-guide">my Social Security account</a>.</li>
<li><strong>Run the numbers</strong> in our <a href="/calculators/retirement-age">retirement age calculator</a> and <a href="/calculators/benefits-estimator">benefits estimator</a>.</li>
</ol>

<h2>What Full Retirement Age Does to Your Monthly Check</h2>
<p>Your full benefit (Primary Insurance Amount, or PIA) is paid at FRA. Claiming earlier reduces it by 5/9 of 1% per month for the first 36 months and 5/12 of 1% per month beyond 36. Waiting past FRA earns delayed retirement credits of 8% per year up to age 70.</p>

<h3>Example: FRA of 67, Full Benefit $2,000 a Month</h3>
<table>
<thead><tr><th>Claiming age</th><th>Share of full benefit</th><th>Monthly benefit</th></tr></thead>
<tbody>
<tr><td>62</td><td>70.00%</td><td>$1,400</td></tr>
<tr><td>63</td><td>75.00%</td><td>$1,500</td></tr>
<tr><td>64</td><td>80.00%</td><td>$1,600</td></tr>
<tr><td>65</td><td>86.67%</td><td>$1,733</td></tr>
<tr><td>66</td><td>93.33%</td><td>$1,866</td></tr>
<tr><td><strong>67 (FRA)</strong></td><td><strong>100%</strong></td><td><strong>$2,000</strong></td></tr>
<tr><td>68</td><td>108%</td><td>$2,160</td></tr>
<tr><td>69</td><td>116%</td><td>$2,320</td></tr>
<tr><td>70</td><td>124%</td><td>$2,480</td></tr>
</tbody>
</table>
<p><em>Before cost-of-living adjustments. See our guide to <a href="/blog/social-security-age-62-vs-67-vs-70">claiming at 62, 67 or 70</a> for break-even ages.</em></p>

<h2>Where Else FRA Matters</h2>
<p><strong>The 2027 earnings test:</strong> Before FRA all year, SSA withholds $1 for every $2 earned above <strong>$25,560</strong>. In the year you reach FRA, the limit jumps to <strong>$67,920</strong> before your FRA month ($1 withheld per $3 over), and disappears completely starting the month you reach FRA. Check your exposure with our <a href="/calculators/earnings-test">earnings test calculator</a>.</p>
<p><strong>Spousal &amp; survivor benefits:</strong> Spouses claiming before their own FRA receive a larger percentage reduction (up to 35% at 62). Survivor benefits use a separate FRA schedule reaching 67 for those born in 1962 or later (66 and 8 months for 1960 births). See our <a href="/blog/social-security-survivor-benefits-guide">survivor benefits guide</a>.</p>
<p><strong>Medicare:</strong> Medicare eligibility starts at age 65 and does not depend on your Social Security FRA.</p>

<h2>Frequently Asked Questions (FAQ)</h2>
<h3>What is the full retirement age for someone born in 1960?</h3>
<p>67 years old for anyone born between January 2, 1960 and December 31, 1960. (Someone born on January 1, 1960 follows the 1959 rule of 66 and 10 months.)</p>
<h3>Is the full retirement age 67 in 2027?</h3>
<p>Yes, for anyone born in 1960 or later. 2027 is the year the 1960 cohort turns 67.</p>
<h3>How much is the reduction at 62?</h3>
<p>30% if your FRA is 67, leaving 70% of your full PIA for life (plus annual COLAs).</p>
<h3>What is "standard monthly benefit age"?</h3>
<p>Under the Claiming Age Clarity Act (Public Law 119-144, signed November 20, 2026), SSA is required to rename "full retirement age" to "standard monthly benefit age" in its notices and publications by November 20, 2027, without changing actual ages or benefit calculations.</p>
<h3>Does my FRA change my Medicare start date?</h3>
<p>No. Medicare eligibility generally begins at age 65.</p>

<h2>Sources</h2>
<ul>
<li>SSA, <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer">2027 Cost-of-Living Adjustment Fact Sheet</a></li>
<li>SSA Office of the Chief Actuary, <a href="https://ssa.gov/OACT/quickcalc/earlyretire.html" target="_blank" rel="noopener noreferrer">Reduction for early retirement</a></li>
<li>Congress.gov, <a href="https://www.congress.gov/bill/119th-congress/house-bill/5284" target="_blank" rel="noopener noreferrer">H.R. 5284 / Public Law 119-144, Claiming Age Clarity Act</a></li>
<li>SSA, <a href="https://www.ssa.gov/pubs/EN-05-10084.pdf" target="_blank" rel="noopener noreferrer">Survivors Benefits (Publication 05-10084)</a></li>
</ul>
<p><em>This guide is educational and is not financial or legal advice. SSA determines your actual benefit.</em></p>`,
  },
  {
    slug: "how-social-security-benefits-are-calculated",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate monthly benefits using your earnings and claiming age.",
      },
    ],
    title: "How Social Security Benefits Are Calculated: AIME, PIA & 2027 Bend Points",
    metaTitle: "How Social Security Benefits Are Calculated (2027)",
    metaDescription: "See how SSA calculates benefits: wage indexing, your top 35 years (AIME), 2027 PIA bend points ($1,340 and $8,077), and claiming-age rules.",
    excerpt: "Social Security uses your 35 highest indexed years, a three-step formula, and your claiming age. This guide shows each step with 2027 bend points and worked examples.",
    content: `<h2>The Short Answer</h2>
<p>SSA calculates a retirement benefit in three steps:</p>
<ol>
<li><strong>AIME:</strong> It adjusts your past earnings for wage growth, picks your <strong>highest 35 years</strong>, adds them up, and divides by 420 months. The result is your <em>average indexed monthly earnings</em>.</li>
<li><strong>PIA:</strong> It runs your AIME through a three-tier formula (90%, 32%, and 15%) split at two dollar amounts called <strong>bend points</strong>. The result is your <em>primary insurance amount</em>, the benefit payable at full retirement age (renamed "standard monthly benefit age" under Public Law 119-144 by Nov. 2027).</li>
<li><strong>Claiming age:</strong> It reduces your PIA if you claim before full retirement age or increases it if you wait (up to age 70).</li>
</ol>
<p>For people who turn 62 in <strong>2027</strong>, the bend points are <strong>$1,340 and $8,077</strong>. For workers retiring in January 2027 with career maximum earnings, the top monthly benefits are $3,094 at 62, <strong>$4,188 at FRA (67)</strong>, and $5,358 at age 70.</p>

<h2>Step 1: Your Earnings Become AIME</h2>
<h3>1a. Only Earnings Up to the Taxable Maximum Count</h3>
<p>Social Security counts each year's earnings only up to that year's <strong>maximum taxable earnings</strong> — <strong>$192,300 in 2027</strong>, up from $184,500 in 2026.</p>

<h3>1b. Earnings Are Indexed to Wage Growth</h3>
<p>Because a dollar earned decades ago bought more than today, SSA multiplies each year before age 60 by a ratio from the <strong>National Average Wage Index (AWI)</strong>:</p>
<blockquote><p>Indexed earnings = earnings in that year × (AWI of your indexing year ÷ AWI of that year)</p></blockquote>
<p>Your <strong>indexing year is the year you turn 60</strong>. Earnings from age 60 onward count at face value. For someone born in 1965 (indexing year 2025, AWI $72,800.33), $40,000 earned in 2000 (AWI $32,154.82) indexes to $40,000 × 2.2641 = <strong>$90,562</strong>.</p>

<h3>1c. Take the Best 35 Years</h3>
<p>SSA selects your 35 highest indexed years (zero-filling any missing years), sums them, divides by <strong>420</strong>, and rounds down to the whole dollar to get your <strong>AIME</strong>.</p>

<h2>Step 2: AIME Becomes PIA (The Bend-Point Formula)</h2>
<p>For someone turning 62 in 2027:</p>
<table>
<thead><tr><th>Tier of AIME</th><th>Rate</th></tr></thead>
<tbody><tr><td>First $1,340</td><td>90%</td></tr><tr><td>$1,340 to $8,077</td><td>32%</td></tr><tr><td>Above $8,077</td><td>15%</td></tr></tbody>
</table>
<p>SSA rounds the PIA down to the next lower dime. Bend points are locked in by the year you <strong>turn 62</strong>, even if you claim at 67 or 70.</p>
<table id="pia-bend-points">
<thead><tr><th>Year you turn 62</th><th>First bend point</th><th>Second bend point</th></tr></thead>
<tbody><tr><td>2025</td><td>$1,226</td><td>$7,391</td></tr><tr><td>2026</td><td>$1,286</td><td>$7,749</td></tr><tr><td>2027</td><td>$1,340</td><td>$8,077</td></tr></tbody>
</table>

<h3>PIA Examples (2027 Bend Points)</h3>
<table>
<thead><tr><th>AIME</th><th>First tier (90%)</th><th>Second tier (32%)</th><th>Third tier (15%)</th><th>PIA</th><th>PIA as % of AIME</th></tr></thead>
<tbody>
<tr><td>$3,000</td><td>$1,206.00</td><td>$531.20</td><td>$0</td><td><strong>$1,737.20</strong></td><td>57.9%</td></tr>
<tr><td>$5,000</td><td>$1,206.00</td><td>$1,171.20</td><td>$0</td><td><strong>$2,377.20</strong></td><td>47.5%</td></tr>
<tr><td>$9,000</td><td>$1,206.00</td><td>$2,155.84</td><td>$138.45</td><td><strong>$3,500.20</strong></td><td>38.9%</td></tr>
<tr><td>$12,000</td><td>$1,206.00</td><td>$2,155.84</td><td>$588.45</td><td><strong>$3,950.20</strong></td><td>32.9%</td></tr>
</tbody>
</table>

<h2>Step 3: Your Claiming Age Adjusts the PIA</h2>
<p>Claiming before FRA cuts your PIA permanently; waiting past FRA increases it up to age 70. See our <a href="/blog/social-security-full-retirement-age-2027">full retirement age chart</a> for exact percentages by birth year.</p>

<h2>Putting It Together: A Full Worked Example</h2>
<p>Assume a worker born in 1965 whose 35 best indexed years average <strong>$72,000</strong>:</p>
<ol>
<li><strong>AIME:</strong> $72,000 × 35 ÷ 420 = <strong>$6,000</strong></li>
<li><strong>PIA (2027 bend points):</strong> $1,206.00 + 0.32 × ($6,000 − $1,340) = <strong>$2,697.20</strong></li>
</ol>
<table>
<thead><tr><th>Claim at</th><th>Share of PIA</th><th>Monthly benefit*</th></tr></thead>
<tbody><tr><td>62</td><td>70%</td><td>$1,888</td></tr><tr><td>67</td><td>100%</td><td>$2,697</td></tr><tr><td>70</td><td>124%</td><td>$3,344</td></tr></tbody>
</table>
<p><em>*Rounded down to whole dollars, before COLAs starting at age 62.</em></p>

<h2>Check Your Own Numbers</h2>
<p>Verify your official earnings record on <a href="/blog/my-social-security-account-complete-guide">my Social Security</a> and model your scenarios using our <a href="/calculators/benefits-estimator">benefits estimator</a>.</p>

<h2>Frequently Asked Questions (FAQ)</h2>
<h3>How many years does Social Security use?</h3>
<p>The 35 highest years of wage-indexed earnings. Fewer than 35 years means zeros fill the gap.</p>
<h3>What are the 2027 Social Security bend points?</h3>
<p>For people turning 62 in 2027, the bend points are $1,340 and $8,077.</p>
<h3>What is the maximum Social Security benefit in 2027?</h3>
<p>SSA lists $4,188/month at full retirement age (67), $3,094/month at age 62, and $5,358/month at age 70 for workers retiring in January 2027 with career maximum earnings.</p>

<h2>Sources</h2>
<ul>
<li>SSA, <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer">2027 COLA fact sheet</a></li>
<li>SSA Office of the Chief Actuary, <a href="https://www.ssa.gov/oact/cola/AWI.html" target="_blank" rel="noopener noreferrer">National Average Wage Index</a> &amp; <a href="https://www.ssa.gov/oact/cola/bendpoints.html" target="_blank" rel="noopener noreferrer">PIA bend points</a></li>
</ul>
<p><em>Examples are educational illustrations calculated from SSA's published tables. SSA determines your actual benefit.</em></p>`,
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-11-13",
    lastUpdated: "2026-12-12",
    readTime: "9 min read",
    image: "/images/articles/how-social-security-benefits-are-calculated.webp",
    imageAlt: "Three connected stages illustrate how indexed earnings become AIME and then a monthly benefit.",
    primaryKeyword: "how social security benefits are calculated",
    secondaryKeywords: ["social security benefit formula 2027", "AIME and PIA explained", "social security bend points 2027", "PIA formula", "how is social security calculated"],
    searchIntent: "Understand exactly how my earnings record becomes a monthly benefit and see a worked example with current numbers.",
  },
  {
    slug: "ssi-payment-amounts-2027",
    relatedTools: [
      {
        href: "/blog/how-to-apply-for-supplemental-security-income",
        label: "How to Apply for Supplemental Security Income",
        description: "Review SSI application steps and what to prepare.",
      },
      {
        href: "/calculators/office-locator",
        label: "Social Security Office Visit Guide",
        description: "Find an SSA office and prepare for an in-person visit.",
      },
    ],
    title: "SSI Payment Amounts in 2027: New Federal Rates, Limits and Payment Dates",
    metaTitle: "SSI Payment Amounts 2027: $1,029 Individual, $1,544 Couple",
    metaDescription: "SSI rises 3.6% in 2027: $1,029 a month for an individual and $1,544 for a couple. See limits, how your payment is figured, and the Dec. 31, 2026 early payout.",
    excerpt: "The 2027 federal SSI payment is $1,029 for an individual and $1,544 for a couple. Here are the new limits, how your actual payment is calculated, and when the raise arrives.",
    category: "SSI",
    author: "Amine Saadi",
    date: "2026-11-13",
    lastUpdated: "2026-12-12",
    readTime: "7 min read",
    image: "/images/articles/ssi-payment-amounts-2027.webp",
    imageAlt: "A payment card and dated calendar illustrate 2027 SSI payment amounts and timing.",
    primaryKeyword: "SSI payment amounts 2027",
    secondaryKeywords: ["SSI increase 2027", "SSI federal benefit rate 2027", "SSI payment schedule December 31 2026", "SSI resource limit 2027", "SSI couple amount 2027"],
    searchIntent: "Find the new 2027 SSI amounts and limits, learn when the increase is paid, and estimate my own payment.",
    content: `<h2>2027 SSI Amounts at a Glance</h2>
<p>SSA announced a <strong>3.6% cost-of-living adjustment (COLA)</strong> for 2027. The maximum federal SSI payment becomes <strong>$1,029 a month for an individual</strong> (up $35) and <strong>$1,544 a month for a couple</strong> (up $53).</p>
<table>
<thead><tr><th></th><th>2026</th><th>2027</th><th>Change</th></tr></thead>
<tbody>
<tr><td>Federal payment, individual</td><td>$994</td><td><strong>$1,029</strong></td><td>+$35</td></tr>
<tr><td>Federal payment, couple</td><td>$1,491</td><td><strong>$1,544</strong></td><td>+$53</td></tr>
<tr><td>Essential person</td><td>$498</td><td><strong>$516</strong></td><td>+$18</td></tr>
<tr><td>Resource limit, individual</td><td>$2,000</td><td>$2,000</td><td>none</td></tr>
<tr><td>Resource limit, couple</td><td>$3,000</td><td>$3,000</td><td>none</td></tr>
<tr><td>Student earned income exclusion, monthly</td><td>$2,410</td><td>$2,500</td><td>+$90</td></tr>
<tr><td>Student earned income exclusion, yearly</td><td>$9,730</td><td>$10,080</td><td>+$350</td></tr>
</tbody>
</table>
<p>Sources: SSA's 2027 COLA fact sheet and SSA's SSI payment-standards table.</p>
<p><strong>These are maximum federal amounts.</strong> Your own payment is lower if you have other income or certain living arrangements, and higher if your state adds a supplement.</p>

<h2>When Does the 2027 Increase Arrive?</h2>
<p>SSI is normally paid on the <strong>first of the month</strong>. When the first day falls on a weekend or federal holiday, SSA generally pays on the preceding business day, so SSI recipients will receive their January 2027 payment—<strong>with the new 2027 amount</strong>—on <strong>Thursday, December 31, 2026</strong> (<a href="https://www.ssa.gov/news/en/press/releases/2026-10-14.html" target="_blank" rel="noopener noreferrer">SSA press release</a>).</p>
<p>What this means in practice:</p>
<ul>
<li>You receive <strong>two payments in December 2026</strong>: one on December 1 and one on December 31 (your January 2027 benefit).</li>
<li><strong>No payment arrives on January 1.</strong> The next deposit is Monday, February 1, 2027.</li>
<li>Plan your rent and bills for the month with that gap in mind.</li>
</ul>
<p>People who receive <strong>Social Security retirement or disability</strong> benefits are on a different schedule and see their 3.6% increase in January 2027. See our <a href="/blog/cola-updates">2027 COLA guide</a> and <a href="/blog/social-security-payment-schedule-2027">2027 Payment Schedule</a>.</p>

<h2>Why the Amounts Are Not Simply "$994 Plus 3.6%"</h2>
<p>The federal rate is derived from an unrounded annual figure that SSA then divides and rounds down ($12,358.92/year for an individual and $18,536.33 for a couple in 2027, producing <strong>$1,029</strong> and <strong>$1,544</strong>/month). Note that the couple rate ($1,544) is $514/month less than two single recipients ($2,058 combined).</p>

<h2>How Your Actual SSI Payment Is Figured</h2>
<blockquote><p>Your SSI = federal payment rate − countable income (+ any state supplement)</p></blockquote>
<p>Federal rules exclude the <strong>first $20/month</strong> of most income, plus for earned wages the <strong>first $65</strong> and <strong>half of the rest</strong> (20 CFR 416.1112 and 416.1124).</p>

<h3>Example 1: Social Security Income Only (2027)</h3>
<p>You live on your own and receive <strong>$400 a month</strong> in Social Security: Countable income = $400 − $20 = $380. SSI = $1,029 − $380 = <strong>$649/month</strong> (before any state supplement).</p>

<h3>Example 2: Part-Time Wages (2027)</h3>
<p>You live on your own and earn <strong>$800 a month</strong> with no other income: Countable earned income = ($800 − $20 − $65) ÷ 2 = $357.50. SSI = $1,029 − $357.50 = <strong>$671.50/month</strong> (before any state supplement).</p>

<h2>SSI Limits and 2027 Disability Thresholds</h2>
<ul>
<li><strong>Resources:</strong> Unchanged at <strong>$2,000</strong> (individual) and <strong>$3,000</strong> (couple).</li>
<li><strong>Student exclusion:</strong> <strong>$2,500/month</strong> and <strong>$10,080/year</strong> for eligible students under 22.</li>
<li><strong>2027 Substantial Gainful Activity (SGA):</strong> <strong>$1,770/month</strong> (non-blind) and <strong>$2,950/month</strong> (blind).</li>
</ul>

<h2>Frequently Asked Questions (FAQ)</h2>
<h3>How much is SSI in 2027?</h3>
<p>The maximum federal payment is $1,029 a month for an individual and $1,544 for a couple.</p>
<h3>Is the SSI increase automatic?</h3>
<p>Yes. SSA applies the COLA to eligible recipients without an application.</p>
<h3>When will I get the 2027 SSI increase?</h3>
<p>SSA states increased SSI payments begin on Thursday, December 31, 2026 (representing the January 2027 payment).</p>
<h3>Did the SSI resource limit go up?</h3>
<p>No. It stays at $2,000 for individuals and $3,000 for couples.</p>
<h3>What if I receive both SSI and Social Security?</h3>
<p>Your Social Security benefit also rises 3.6%. Because Social Security counts as unearned income for SSI (after the $20 exclusion), your SSI payment adjusts accordingly. See <a href="/blog/supplemental-security-income">SSI eligibility rules</a>.</p>

<h2>Sources</h2>
<ul>
<li>SSA, <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer">2027 Cost-of-Living Adjustment Fact Sheet</a></li>
<li>SSA Office of the Chief Actuary, <a href="https://www.ssa.gov/OACT/COLA/SSI.html" target="_blank" rel="noopener noreferrer">SSI Federal Payment Amounts</a></li>
<li>SSA, <a href="https://www.ssa.gov/news/en/press/releases/2026-10-14.html" target="_blank" rel="noopener noreferrer">Social Security Announces 3.6 Percent Benefit Increase for 2027</a></li>
</ul>
<p><em>This guide is educational and is not legal advice. SSA decides eligibility and your actual payment.</em></p>`,
  },
  {
    slug: "how-to-calculate-taxable-social-security-provisional-income",
    relatedTools: [
      {
        href: "/calculators/tax-calculator",
        label: "Social Security Benefits Tax Calculator",
        description: "Estimate how much of your benefits may be federally taxable.",
      },
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate your gross retirement benefits before tax planning.",
      },
    ],
    title: "How to Calculate Social Security Taxes & Provisional Income (2026–2027)",
    metaTitle: "How to Calculate Social Security Taxes",
    metaDescription: "Up to 85% of your Social Security check may be taxed. Learn the Provisional Income formula, IRS thresholds, $6,000 senior deduction, and state rules.",
    excerpt: "Up to 85% of your Social Security check may be taxed by the IRS. Learn the Provisional Income formula, the $6,000 senior bonus deduction, and the 8 states that still tax benefits.",    category: "Taxes",
    author: "Amine Saadi",
    date: "2026-11-18",
    lastUpdated: "2026-12-12",
    readTime: "9 min read",
    image: "/images/articles/how-to-calculate-taxable-social-security-provisional-income.webp",
    imageAlt: "Layered income bands and a tax worksheet illustrate provisional income and taxable benefits.",
    primaryKeyword: "how to calculate social security taxes",
    secondaryKeywords: ["provisional income calculator", "taxable social security benefits calculator", "how much of my social security is taxable", "2027 social security tax thresholds"],
    searchIntent: "Calculate which portion of Social Security benefits is taxable using provisional income.",
    content: `<p><strong>Up to 85% of your Social Security benefits can be included in federal taxable income if your combined "Provisional Income" exceeds $34,000 as a single filer or $44,000 as a married couple filing jointly.</strong> Because these IRS thresholds have never been indexed for inflation, annual COLAs—including the <strong>3.6% COLA for 2027</strong>—push more retirees into taxable tiers every year. At the same time, an enhanced <strong>$6,000 senior deduction</strong> ($12,000 joint) for taxpayers age 65+ (2025–2028) can offset taxable income on your return.</p>

<p>Instead of guessing what you will owe the IRS, plug your numbers directly into our interactive <a href="/calculators/tax-calculator">Social Security Tax Calculator</a> or follow the step-by-step Provisional Income formula below.</p>

<h2>Step 1: Calculate Your IRS Provisional Income</h2>
<p><strong>Provisional Income = Adjusted Gross Income (excluding SS) + Tax-Exempt Interest + (50% × Annual Social Security Benefits)</strong></p>

<h3>What Counts Toward Provisional Income?</h3>
<ol>
  <li><strong>Adjusted Gross Income (excluding SS):</strong> Wages, self-employment net earnings, traditional 401(k) and IRA withdrawals, taxable pensions, dividends, and capital gains.</li>
  <li><strong>Tax-Exempt Interest:</strong> Municipal bond interest (Form 1099-INT, Box 8) is added back when checking Social Security taxability.</li>
  <li><strong>Half (50%) of Gross Social Security Benefits:</strong> Use Box 5 of Form SSA-1099 <em>before</em> Medicare Part B ($209.40/mo in 2027) is deducted.</li>
</ol>
<p><em>Note: Qualified distributions from a <strong>Roth IRA or Roth 401(k)</strong> do NOT count toward Provisional Income.</em></p>

<h2>Step 2: Check the IRS Social Security Tax Thresholds (2026 &amp; 2027)</h2>
<p>Remember: <strong>85% is the maximum share of your benefit included in taxable income</strong>—you never pay an 85% tax rate; rather, that taxable portion is taxed at your regular marginal income tax bracket (10%, 12%, 22%, etc.).</p>

<table>
<thead><tr><th>Filing Status</th><th>Tier 1: 0% Taxable</th><th>Tier 2: Up to 50% Taxable</th><th>Tier 3: Up to 85% Taxable</th></tr></thead>
<tbody>
<tr><td><strong>Single, Head of Household, or Qualifying Surviving Spouse</strong></td><td>Below $25,000</td><td>$25,000 – $34,000</td><td>Above $34,000</td></tr>
<tr><td><strong>Married Filing Jointly</strong></td><td>Below $32,000</td><td>$32,000 – $44,000</td><td>Above $44,000</td></tr>
<tr><td><strong>Married Filing Separately</strong> <em>(lived together at any time)</em></td><td>$0 <em>(No exemption)</em></td><td>$0</td><td><strong>Up to 85% taxable immediately</strong></td></tr>
</tbody>
</table>

<h2>Step 3: Real-World Calculation Examples</h2>
<h3>Example A: Single Retiree (Moderate Retirement Income)</h3>
<ul>
<li><strong>Annual Social Security Benefit:</strong> $26,000 ($13,000 = 50%)</li>
<li><strong>Traditional IRA Withdrawals:</strong> $24,000 | <strong>Municipal Bond Interest:</strong> $1,000</li>
<li><strong>Provisional Income:</strong> $24,000 + $1,000 + $13,000 = <strong>$38,000</strong></li>
</ul>
<p>The first $25,000 is 0% taxable; 50% of the $9,000 middle tier ($25k–$34k) adds <strong>$4,500</strong>; and 85% of the $4,000 excess above $34,000 adds <strong>$3,400</strong>—making <strong>$7,900</strong> (30.4% of their $26,000 benefit) taxable income before deductions.</p>

<h3>Example B: Married Couple Filing Jointly</h3>
<ul>
<li><strong>Combined Annual Social Security Benefits:</strong> $42,000 ($21,000 = 50%)</li>
<li><strong>Pension &amp; 401(k) Income:</strong> $35,000</li>
<li><strong>Provisional Income:</strong> $35,000 + $21,000 = <strong>$56,000</strong></li>
</ul>
<p>The $12,000 Tier 2 band ($32k–$44k) at 50% gives $6,000, plus 85% of the $12,000 excess above $44,000 ($10,200) = <strong>$16,200</strong> of taxable Social Security benefits.</p>

<h2>4 Legal Strategies to Reduce Taxes on Your Benefits</h2>
<ol>
  <li><strong>Draw From Roth Accounts During High-Expense Years:</strong> Qualified Roth IRA/401(k) withdrawals do not increase Provisional Income.</li>
  <li><strong>Execute Roth Conversions Before Claiming:</strong> Shrinking traditional IRA balances before age 67–70 reduces future Required Minimum Distributions (RMDs).</li>
  <li><strong>Use Qualified Charitable Distributions (QCDs) at Age 70½+:</strong> Donating directly from an IRA (up to <strong>$111,000 in 2026</strong> and <strong>$114,000 in 2027</strong>) satisfies RMDs without raising AGI or Provisional Income.</li>
  <li><strong>Know Your State Rules &amp; the $6,000 Senior Deduction:</strong> Only <strong>8 states</strong> still tax Social Security benefits in 2026–2027 (Colorado, Connecticut, Minnesota, Montana, New Mexico, Rhode Island, Utah, and Vermont), and 42 states plus D.C. fully exempt them. Nationally, taxpayers 65+ also get an enhanced <strong>$6,000 senior deduction</strong> ($12,000 joint, 2025–2028) subject to MAGI phaseouts ($75k single / $150k joint).</li>
</ol>

<h2>Frequently Asked Questions (FAQ)</h2>
<h3>How do I have federal taxes withheld from my Social Security check?</h3>
<p>Log into <em>my Social Security</em> or submit <strong>IRS Form W-4V</strong> to choose a flat <strong>7%, 10%, 12%, or 22%</strong> federal withholding rate.</p>
<h3>Are SSDI and SSI benefits taxed the same way?</h3>
<p>SSDI uses the same Provisional Income thresholds as retirement benefits ($25,000 single / $32,000 joint). <strong>SSI</strong> payments are <strong>never</strong> taxable.</p>`,
  },
  {
    slug: "social-security-spousal-benefits-complete-rules-chart",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate retirement benefits and compare claiming ages.",
      },
      {
        href: "/calculators/break-even",
        label: "Break-Even Age Calculator",
        description: "Compare cumulative benefits across different claiming ages.",
      },
      {
        href: "/calculators/earnings-test",
        label: "Social Security Earnings Test Calculator",
        description: "Check 2026–2027 limits if claiming a spousal benefit while working.",
      },
    ],
    title: "Social Security Spousal Benefits: 2026–2027 Rules, Ages & Chart",
    metaTitle: "Social Security Spousal Benefits: 2027 Rules & Chart",
    metaDescription: "Learn Social Security spousal and divorced-spouse rules, payout rates by age (32.5%–50%), 2027 earnings limits ($25,560), and why waiting past 67 adds $0.",
    excerpt: "Learn how Social Security spousal and divorced-spouse benefits work, the payout percentage by age (32.5% to 50%), 2026–2027 work limits, and why waiting past 67 won't pay more.",   category: "Spousal Benefits",
    author: "Amine Saadi",
    date: "2026-11-18",
    lastUpdated: "2026-12-12",
    readTime: "8 min read",
    image: "/images/articles/social-security-spousal-benefits-complete-rules-chart.webp",
    imageAlt: "Two partner profiles and a shared benefit timeline illustrate Social Security spousal rules.",
    primaryKeyword: "what is social security spousal benefit",
    secondaryKeywords: [
      "spousal benefit percentage by age",
      "social security spousal benefits rules",
      "delayed retirement credits spousal benefit",
      "divorced spouse social security rules",
    ],
    searchIntent: "Find Social Security spousal benefit eligibility, payout percentages, and divorced-spouse rules.",
    content: `<p><strong>A Social Security spousal benefit allows a lower-earning or non-working spouse to receive up to 50% of the higher-earning spouse's Full Retirement Age benefit—even if they never paid into Social Security themselves.</strong> Coordinating when each partner files is essential for maximizing household retirement income.</p>

<p>Review our <a href="/guides/spousal-benefits">spousal and divorced benefits overview</a>, or use the age-reduction chart and rules below to plan your claim.</p>

<h2>Core Eligibility Requirements for Spousal Benefits</h2>
<ol>
<li><strong>Length of Marriage:</strong> Married for at least <strong>one continuous year</strong> (exceptions apply if caring for your spouse's child).</li>
<li><strong>Minimum Age:</strong> At least <strong>age 62</strong> (unless caring for an eligible child under age 16 or a child with a disability).</li>
<li><strong>Primary Worker Must File:</strong> Your current spouse must have <strong>already filed</strong> for their own retirement or disability benefits before you can collect a spousal benefit on their record.</li>
</ol>

<h2>Spousal Benefit Percentage by Age (For 1960+ Birth Cohort)</h2>
<p>Claiming a spousal benefit before your Full Retirement Age (age 67 for anyone born in 1960 or later) results in a <strong>permanent reduction</strong>: 25/36 of 1% per month for the first 36 months and 5/12 of 1% per month beyond 36 months—cutting the 50% maximum down to <strong>32.50%</strong> at age 62.</p>

<table>
<thead><tr><th>Age You Claim Spousal Benefit</th><th>Months Before FRA (Age 67)</th><th>Percentage of Spouse's Full Benefit (PIA)</th><th>Monthly Payout (If Spouse's PIA = $3,000)</th></tr></thead>
<tbody>
<tr><td><strong>62</strong></td><td>60 months early</td><td><strong>32.50%</strong></td><td>$975 / month</td></tr>
<tr><td><strong>63</strong></td><td>48 months early</td><td><strong>35.00%</strong></td><td>$1,050 / month</td></tr>
<tr><td><strong>64</strong></td><td>36 months early</td><td><strong>37.50%</strong></td><td>$1,125 / month</td></tr>
<tr><td><strong>65</strong></td><td>24 months early</td><td><strong>41.67%</strong></td><td>$1,250 / month</td></tr>
<tr><td><strong>66</strong></td><td>12 months early</td><td><strong>45.83%</strong></td><td>$1,375 / month</td></tr>
<tr><td><strong>67 (FRA)</strong></td><td><strong>0 months</strong></td><td><strong>50.00% (Maximum)</strong></td><td><strong>$1,500 / month</strong></td></tr>
<tr><td><strong>68 – 70</strong></td><td>Delayed past FRA</td><td><strong>50.00% (No extra credits)</strong></td><td><strong>$1,500 / month</strong></td></tr>
</tbody>
</table>

<p><strong>Key Rule:</strong> Spousal benefits <strong>do not</strong> earn 8% annual Delayed Retirement Credits past Full Retirement Age, and if your partner waits until 70 to boost their own check to 124%, your spousal benefit is still capped at 50% of their age-67 PIA.</p>

<h2>How "Deemed Filing" Works When You Have Your Own Work Record</h2>
<p>Under the <strong>Deemed Filing rule</strong> (for everyone born on or after January 2, 1954), applying for either your own retirement benefit or a spousal benefit automatically files you for both. SSA pays your own earned retirement benefit first and adds a spousal "top-up" if 50% of your spouse's PIA exceeds your own PIA.</p>

<h2>Divorced Spouse Social Security Rules (10-Year Rule)</h2>
<ul>
<li><strong>10-Year Marriage Rule:</strong> Your marriage lasted at least <strong>10 consecutive years</strong> prior to the final divorce decree.</li>
<li><strong>Currently Unmarried:</strong> You are unmarried when filing on a living ex-spouse's record.</li>
<li><strong>Independently Entitled Divorced Spouse Rule:</strong> If divorced for at least <strong>two continuous years</strong> and both ex-spouses are at least age 62, you can claim on your ex-spouse's record <strong>even if they have not yet filed</strong>, without reducing their check or a new spouse's check.</li>
</ul>

<h2>Working While Collecting Spousal Benefits (2026–2027 Earnings Test)</h2>
<p>If you claim spousal benefits before your own Full Retirement Age and continue working, the Retirement Earnings Test applies: SSA withholds $1 for every $2 earned above <strong>$24,480 in 2026</strong> (<strong>$25,560 in 2027</strong>) when under FRA all year, or $1 for every $3 above <strong>$65,160 in 2026</strong> (<strong>$67,920 in 2027</strong>) in the year you reach FRA.</p>

<h2>Frequently Asked Questions (FAQ)</h2>
<h3>What happens to my spousal benefit if my spouse passes away?</h3>
<p>Your spousal benefit transitions into a <strong>Survivor Benefit</strong> (see our <a href="/blog/social-security-survivor-benefits-guide">Survivor Benefits Guide</a>), which can reach up to <strong>100%</strong> of the deceased spouse's benefit amount (including Delayed Retirement Credits).</p>

<h3>Can I collect a spousal benefit if my spouse is receiving SSDI?</h3>
<p><strong>Yes.</strong> If your spouse receives SSDI, you can claim a spousal benefit at age 62 or older (or any age if caring for their child under age 16), subject to the Family Maximum Benefit cap.</p>

<h3>Does the WEP/GPO repeal restore spousal benefits for teachers and government retirees?</h3>
<p>Yes. Under the 2025 Social Security Fairness Act, the Government Pension Offset (GPO) is repealed. If you never applied because GPO zeroed out your benefit, contact SSA to file a new application.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.ssa.gov/benefits/retirement/planner/agereduction.html" target="_blank" rel="noopener noreferrer">SSA — Retirement Age and Benefit Reduction</a></li>
<li><a href="https://www.ssa.gov/oact/quickcalc/spouse.html" target="_blank" rel="noopener noreferrer">SSA — Benefits for Spouses</a></li>
</ul>`,
  },
  {
    slug: "social-security-payment-schedule-2027",
    title: "Social Security Payment Schedule 2027: Dates by Birthday",
    metaTitle: "Social Security Payment Schedule 2027: Dates by Birthday",
    metaDescription: "When Social Security and SSI are paid in 2027 by birthday, with every month's dates, holiday exceptions, and the early payment on December 31, 2026.",
    excerpt: "Find 2027 Social Security payment dates by birthday, plus payment dates for those paid on the 3rd and SSI recipients, adjusted for weekends and federal holidays.",
    content: `<div class="my-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
<p class="m-0 text-sm leading-6 text-emerald-950"><strong>Quick answer:</strong> Most Social Security retirement payments in 2027 arrive on the second, third, or fourth Wednesday based on your birth date (1–10, 11–20, or 21–31). Some recipients are paid on the 3rd, while SSI is scheduled for the 1st. When a date falls on a weekend or federal holiday, payment moves to the preceding business day; both January 2027 SSI and January 2027 3rd-of-month payments are scheduled for Thursday, December 31, 2026.</p>
</div>
<p>This calendar lays out the 2027 payment dates month by month so you can identify your payment group and exact deposit date. Dates shown reflect standard SSA scheduling rules and federal holiday shifts.</p>

<h2>Payment Dates by Birthday</h2>
<p>For recipients on the Wednesday schedule, your birth day of the month sets your group: birth dates 1–10 use the second Wednesday, birth dates 11–20 use the third Wednesday, and birth dates 21–31 use the fourth Wednesday.</p>
<p>People who began receiving Social Security before May 1997, or who receive both Social Security and SSI, follow the 3rd-of-the-month schedule instead.</p>

<h3>2027 Payment Dates in One Table</h3>
<p>Dates are formatted as year-month-day (YYYY-MM-DD).</p>
${renderPaymentSchedule2027Table()}
<p>When a scheduled date falls on a weekend or federal holiday, the payment date can fall in the prior calendar month. For example, because January 1, 2027 is New Year's Day (Friday) and January 3, 2027 is a Sunday, both January 2027 SSI and January 2027 3rd-of-month checks arrive on <strong>December 31, 2026</strong>—those are January 2027 benefits arriving early, not extra December payments.</p>

<h2>Who Is Paid on the 3rd</h2>
<p>People who started receiving Social Security before May 1997, as well as those receiving both Social Security and SSI, use the monthly 3rd schedule (adjusted to the preceding business day when a weekend or federal holiday applies).</p>

<h2>SSI Payment Dates</h2>
<p>SSI payments are normally scheduled for the 1st of each month, shifting earlier when the 1st falls on a weekend or holiday (including December 31, 2026 for January; April 30 for May; and July 30 for August 2027). For benefit amounts and program details, see <a href="/blog/ssi-payment-amounts-2027" class="font-semibold underline">SSI payment amounts for 2027</a> and our <a href="/blog/supplemental-security-income" class="font-semibold underline">Supplemental Security Income guide</a>.</p>

<h2>Estimate Benefits and Check Related Rules</h2>
<p>To estimate a retirement benefit, use the <a href="/calculators/benefits-estimator" class="font-semibold underline">Social Security benefits estimator</a>, and review <a href="/blog/cola-updates" class="font-semibold underline">the 2027 COLA update</a> for annual cost-of-living changes.</p>

<h2>Frequently Asked Questions (FAQ)</h2>
<h3>Which Wednesday do I use for my birthday?</h3>
<p>Use the second Wednesday for birth dates 1–10, the third Wednesday for 11–20, and the fourth Wednesday for 21–31, unless you are on the 3rd-of-the-month schedule.</p>
<h3>What if I started benefits before May 1997?</h3>
<p>You follow the monthly 3rd schedule (adjusted to the preceding business day when a weekend or federal holiday applies), rather than the birthday-based Wednesday schedule.</p>
<h3>When is SSI paid in January 2027?</h3>
<p>The January 2027 SSI payment is scheduled for Thursday, December 31, 2026, and represents your January benefit payment.</p>
<h3>Why is a date shown in the previous month?</h3>
<p>When a scheduled payment date lands on a weekend or federal holiday, it moves to the preceding business day, which can place it in the prior calendar month.</p>
<h3>Does this table tell me how much I will receive?</h3>
<p>No. It covers payment dates only; use our benefit estimator and SSI resources to check benefit amounts.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.ssa.gov/pubs/calendar.htm" target="_blank" rel="noopener noreferrer" class="underline">SSA — Benefits payment calendar</a></li>
<li><a href="https://www.ssa.gov/news/en/press/releases/2026-10-14.html" target="_blank" rel="noopener noreferrer" class="underline">SSA — 2027 COLA announcement and early SSI payment date</a></li>
<li><a href="https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" target="_blank" rel="noopener noreferrer" class="underline">OPM — 2027 Federal Holiday Schedule</a></li>
</ul>`,
    category: "Retirement Planning",
    author: "Amine Saadi",
    date: "2026-12-11",
    lastUpdated: "2026-12-12",
    readTime: "6 min read",
    image: "/images/articles/social-security-payment-schedule-2027.webp",
    imageAlt: "A 2027 calendar highlights payment weeks to illustrate the Social Security deposit schedule.",
    primaryKeyword: "social security payment schedule 2027",
    secondaryKeywords: [
      "social security payment dates 2027",
      "when is social security paid",
      "ssi payment dates 2027",
      "social security payment by birthday",
    ],
    searchIntent: "Find the exact date my Social Security or SSI payment arrives in each month of 2027.",
    relatedTools: [
      {
        href: "/calculators/benefits-estimator",
        label: "Social Security Benefits Estimator",
        description: "Estimate a retirement benefit; this tool does not calculate payment dates.",
      },
    ],
  },
];

export const categories = [
  "All",
  ...Array.from(new Set(articles.map((article) => article.category))).sort(),
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  if (category === "All") return articles;
  return articles.filter(a => a.category === category);
}