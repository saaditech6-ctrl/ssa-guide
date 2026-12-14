import { mkdir, readFile } from "node:fs/promises"
import path from "node:path"
import process from "node:process"
import sharp from "sharp"
import ts from "typescript"

const root = process.cwd()
const sourcePath = path.join(root, "src", "lib", "articles.ts")
const outputDirectory = path.join(root, "public", "images", "articles")
const source = await readFile(sourcePath, "utf8")
const sourceFile = ts.createSourceFile(sourcePath, source, ts.ScriptTarget.Latest, true)
const articlesArray = findArticlesArray(sourceFile)

if (!articlesArray) {
  throw new Error("Could not find the article array in src/lib/articles.ts")
}

const designs = {
  "cola-updates": {
    scene: "cola",
    alt: "An upward benefit chart and updated payment card illustrate the 2027 Social Security cost-of-living increase.",
  },
  "medicare-2027-costs-premiums-guide": {
    scene: "medicare-costs",
    alt: "A Medicare card, medical cross, and cost summary illustrate 2027 premiums and deductibles.",
  },
  "historical-social-security-cola-increases": {
    scene: "cola-history",
    alt: "A timeline of varied annual benefit adjustments illustrates Social Security COLA history since 1975.",
  },
  "does-ssdi-have-an-asset-limit": {
    scene: "ssdi-assets",
    alt: "A home and protected savings jar illustrate how SSDI eligibility differs from asset-tested programs.",
  },
  "social-security-age-62-vs-67-vs-70": {
    scene: "claiming-ages",
    alt: "Three age markers compare Social Security claiming at 62, full retirement age 67, and 70.",
  },
  "how-to-apply-for-disability": {
    scene: "disability-application",
    alt: "A completed checklist and organized records illustrate the SSDI application process.",
  },
  "social-security-early-retirement-penalty-62": {
    scene: "early-retirement",
    alt: "An age-62 clock and a reduced benefit line illustrate the tradeoff of claiming early.",
  },
  "supplemental-security-income": {
    scene: "ssi-eligibility",
    alt: "A resource jar and eligibility checklist illustrate SSI's income and asset rules.",
  },
  "irs-tax-withholding-estimator-guide": {
    scene: "tax-withholding",
    alt: "A tax form, calculator, and withholding sliders illustrate retirement tax planning.",
  },
  "social-security-delayed-retirement-credits": {
    scene: "delayed-credits",
    alt: "A rising benefit line and age-70 marker illustrate Social Security delayed retirement credits.",
  },
  "check-how-much-social-security-i-will-get": {
    scene: "benefit-estimate",
    alt: "A benefit statement and monthly payment chart illustrate how to check an estimated Social Security amount.",
  },
  "social-security-survivor-benefits-guide": {
    scene: "survivor-benefits",
    alt: "Two linked benefit paths and a protective arch illustrate Social Security survivor benefits.",
  },
  "can-you-collect-survivor-benefits-and-your-own-social-security-at-the-same-time": {
    scene: "dual-benefits",
    alt: "Two benefit cards feed into one payment path to illustrate survivor and retirement benefit coordination.",
  },
  "social-security-benefits-for-children-after-parent-death": {
    scene: "child-benefits",
    alt: "A child figure beneath a protective arch illustrates survivor benefits for eligible children.",
  },
  "how-to-apply-for-supplemental-security-income": {
    scene: "ssi-application",
    alt: "A three-step application checklist illustrates how to prepare and apply for SSI.",
  },
  "social-security-fairness-act-wep-gpo-repeal-explained": {
    scene: "fairness-act",
    alt: "Balanced pension records and benefit statements illustrate the WEP and GPO repeal.",
  },
  "social-security-and-401k-how-they-work-together": {
    scene: "retirement-income",
    alt: "A monthly benefit stream and invested retirement account converge in a retirement income plan.",
  },
  "how-to-get-a-replacement-social-security-card": {
    scene: "replacement-card",
    alt: "A secure identity card with a verification shield illustrates replacing a Social Security card.",
  },
  "is-medicare-only-over-65": {
    scene: "medicare-eligibility",
    alt: "An age timeline with an earlier eligibility marker illustrates Medicare coverage before age 65.",
  },
  "highest-social-security-benefit-per-month": {
    scene: "maximum-benefit",
    alt: "A rising monthly benefit chart and highlighted maximum marker illustrate the highest Social Security payments.",
  },
  "social-security-earnings-test-limit": {
    scene: "earnings-test",
    alt: "Work income bars cross an earnings threshold beside a benefit statement to illustrate the retirement earnings test.",
  },
  "social-security-self-employment-tax-guide-2026": {
    scene: "self-employment-tax",
    alt: "A self-employment tax worksheet divides earnings into Social Security and Medicare contributions.",
  },
  "my-social-security-account-complete-guide": {
    scene: "account-dashboard",
    alt: "A secure account dashboard shows benefit estimates, an earnings chart, and an identity shield.",
  },
  "social-security-cola": {
    scene: "cola-basics",
    alt: "An inflation trend and adjusted benefit line illustrate how the Social Security COLA works.",
  },
  "social-security-whats-really-changing-in-2027": {
    scene: "annual-changes",
    alt: "Four illustrated panels summarize retirement, health care, tax, and payment changes for 2027.",
  },
  "social-security-full-retirement-age-2027": {
    scene: "retirement-age",
    alt: "A birth-year timeline and retirement-age marker illustrate full retirement age in 2027.",
  },
  "how-social-security-benefits-are-calculated": {
    scene: "benefit-formula",
    alt: "Three connected stages illustrate how indexed earnings become AIME and then a monthly benefit.",
  },
  "ssi-payment-amounts-2027": {
    scene: "ssi-payments",
    alt: "A payment card and dated calendar illustrate 2027 SSI payment amounts and timing.",
  },
  "how-to-calculate-taxable-social-security-provisional-income": {
    scene: "taxable-benefits",
    alt: "Layered income bands and a tax worksheet illustrate provisional income and taxable benefits.",
  },
  "social-security-spousal-benefits-complete-rules-chart": {
    scene: "spousal-benefits",
    alt: "Two partner profiles and a shared benefit timeline illustrate Social Security spousal rules.",
  },
  "social-security-payment-schedule-2027": {
    scene: "payment-schedule",
    alt: "A 2027 calendar highlights payment weeks to illustrate the Social Security deposit schedule.",
  },
  "social-security-state-cyberattack-update-2026": {
    scene: "state-connection-pause",
    alt: "A Social Security information card and a state unemployment claim portal are separated by a temporary connection pause and protected by a security shield.",
  },
}

const supportingImages = [
  {
    name: "ssi-application-lifecycle",
    category: "SSI APPLICATION GUIDE",
    source: "/images/articles/ssi-application-lifecycle.webp",
    alt: "A six-step SSI process moves from eligibility and financial screening through application, review, and notice.",
    scene: "ssi-lifecycle",
  },
  {
    name: "my-social-security-account-dashboard",
    category: "ACCOUNT & APPLICATIONS",
    source: "/images/articles/my-social-security-account-dashboard.webp",
    alt: "A my Social Security dashboard shows benefit estimates, earnings history, and Login.gov or ID.me sign-in options.",
    scene: "account-setup",
  },
  {
    name: "social-security-cola-household-costs",
    category: "COLA UPDATES",
    source: "/images/articles/social-security-cola-household-costs.webp",
    alt: "A household price trend and adjusted benefit line illustrate how Social Security adjustments respond to inflation.",
    scene: "cola-purchasing-power",
  },
  {
    name: "social-security-cola-calculation-process",
    category: "COLA UPDATES",
    source: "/images/articles/social-security-cola-calculation-process.webp",
    alt: "A four-stage diagram shows July-to-September CPI-W readings averaged and compared with the prior COLA baseline.",
    scene: "cola-method",
  },
  {
    name: "social-security-early-retirement-claiming-ages",
    category: "RETIREMENT PLANNING",
    source: "/images/articles/social-security-early-retirement-claiming-ages.webp",
    alt: "A comparison chart shows 70% of full benefits at 62, 100% at full retirement age 67, and 124% at age 70.",
    scene: "early-claiming-comparison",
  },
]

const palette = {
  navy: "#0b2045",
  deep: "#071530",
  blue: "#4578ba",
  paleBlue: "#dce6f4",
  gold: "#c99510",
  paleGold: "#faf0cc",
  cream: "#f7f5ef",
  paper: "#fffefa",
  line: "#d9d5cb",
  slate: "#687487",
  green: "#4b7868",
  paleGreen: "#e5eee7",
}

const P = palette
const card = (x, y, width, height, fill = P.paper, radius = 20) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${P.line}" stroke-width="2"/>`
const text = (x, y, value, size = 20, fill = P.navy, weight = 600, anchor = "start") =>
  `<text x="${x}" y="${y}" fill="${fill}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${value}</text>`
const line = (x1, y1, x2, y2, color = P.line, width = 3) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
const dot = (cx, cy, radius = 8, fill = P.gold) =>
  `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${fill}"/>`
const coin = (cx, cy, radius = 38) =>
  `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${P.paleGold}" stroke="${P.gold}" stroke-width="4"/>` +
  `<path d="M${cx} ${cy - radius * 0.48}v${radius * 0.96}m${radius * 0.2 * -1} ${radius * 0.2 * -1}h${radius * 0.4}a${radius * 0.17} ${radius * 0.17} 0 0 0 0-${radius * 0.34}h-${radius * 0.4}a${radius * 0.17} ${radius * 0.17} 0 0 1 0-${radius * 0.34}h${radius * 0.4}" fill="none" stroke="${P.gold}" stroke-width="4" stroke-linecap="round"/>`
const chartGrid = (x, y, width, height, rows = 3, columns = 4) => {
  const lines = []
  for (let row = 1; row < rows; row += 1) {
    lines.push(line(x, y + (height / rows) * row, x + width, y + (height / rows) * row, "#e9e5dc", 2))
  }
  for (let column = 1; column < columns; column += 1) {
    lines.push(line(x + (width / columns) * column, y, x + (width / columns) * column, y + height, "#efede7", 2))
  }
  return lines.join("")
}

function drawScene(scene) {
  switch (scene) {
    case "cola":
      return `${card(180, 155, 840, 375)}${text(225, 215, "ANNUAL BENEFIT ADJUSTMENT", 16, P.slate, 700)}
        ${chartGrid(245, 255, 430, 205, 4, 5)}
        <path d="M255 420 L340 390 L420 405 L505 335 L585 350 L665 275" fill="none" stroke="${P.blue}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        ${dot(665, 275, 12, P.gold)}${coin(830, 350, 60)}${text(830, 359, "↑", 34, P.gold, 700, "middle")}
        ${card(705, 205, 250, 72, P.navy, 14)}${text(830, 252, "2027 • 3.6%", 24, P.paper, 700, "middle")}
        ${line(740, 448, 930, 448, P.line, 4)}${dot(740, 448, 7, P.blue)}${dot(930, 448, 7, P.gold)}`
    case "ssi-lifecycle":
      return `${text(600, 205, "FROM ELIGIBILITY CHECK TO SSA DECISION", 16, P.slate, 700, "middle")}
        ${[
          ["01", "ELIGIBILITY"],
          ["02", "RESOURCES"],
          ["03", "APPLY"],
          ["04", "REVIEW"],
          ["05", "DECISION"],
          ["06", "NEXT STEPS"],
        ].map(([step, label], index) => {
          const x = 132 + index * 157
          const fill = index === 4 ? P.paleGold : index % 2 ? P.paper : P.paleBlue
          return `${card(x, 245, 140, 205, fill, 18)}
            <circle cx="${x + 70}" cy="295" r="25" fill="${index === 4 ? P.gold : P.navy}"/>
            ${text(x + 70, 302, step, 14, P.paper, 700, "middle")}
            ${text(x + 70, 362, label, 12, P.navy, 700, "middle")}
            <path d="M${x + 34} 390h72" stroke="${index === 4 ? "#ead38b" : "#b3c9e8"}" stroke-width="6" stroke-linecap="round"/>
            ${index < 5 ? `<path d="M${x + 145} 343h14m-7-7 7 7-7 7" fill="none" stroke="${P.gold}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ""}`
        }).join("")}`
    case "account-setup":
      return `${card(195, 190, 365, 290, P.paleBlue, 22)}${text(240, 235, "CHOOSE A SIGN-IN PARTNER", 15, P.navy, 700)}
        ${card(235, 275, 285, 62)}${dot(268, 306, 13, P.blue)}${text(300, 312, "Login.gov", 17, P.navy, 700)}
        ${card(235, 360, 285, 62)}${dot(268, 391, 13, P.gold)}${text(300, 397, "ID.me", 17, P.navy, 700)}
        ${line(560, 330, 635, 330, P.gold, 6)}<path d="M621 315l16 15-16 15" fill="none" stroke="${P.gold}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        ${card(655, 190, 350, 290, P.paper, 22)}${text(700, 235, "YOUR ACCOUNT", 16, P.slate, 700)}
        ${card(700, 265, 260, 70, P.paleGold, 16)}${text(730, 295, "BENEFIT ESTIMATE", 12, P.slate, 700)}${line(730, 315, 920, 315, P.gold, 6)}
        ${chartGrid(710, 365, 185, 78, 3, 4)}<path d="M720 425l55-30 42 13 61-32" fill="none" stroke="${P.blue}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M930 370l-28 18v34c0 25 14 42 28 51 15-9 28-26 28-51v-34z" fill="${P.paleGreen}" stroke="${P.green}" stroke-width="3"/>
        <path d="M920 422l8 8 14-17" fill="none" stroke="${P.green}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
    case "cola-purchasing-power":
      return `${card(190, 175, 390, 310, P.paper, 22)}${text(240, 225, "EVERYDAY COSTS", 16, P.slate, 700)}
        ${[0, 1, 2].map((index) => {
          const y = 270 + index * 62
          return `<circle cx="265" cy="${y}" r="16" fill="${[P.paleGold, P.paleBlue, P.paleGreen][index]}" stroke="${[P.gold, P.blue, P.green][index]}" stroke-width="3"/>
            <path d="M300 ${y}h${[135, 190, 155][index]}" stroke="${P.line}" stroke-width="7" stroke-linecap="round"/>
            <path d="M470 ${y - 9}v18m-8-9h16" stroke="${P.gold}" stroke-width="3" stroke-linecap="round"/>`
        }).join("")}
        ${line(580, 325, 650, 325, P.gold, 6)}<path d="M637 310l16 15-16 15" fill="none" stroke="${P.gold}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        ${card(680, 220, 320, 220, P.navy, 24)}<path d="M725 282h210" stroke="#51678d" stroke-width="5" stroke-linecap="round"/>
        ${text(725, 322, "BENEFIT UPDATE", 16, "#c5d5ed", 700)}
        <path d="M725 390l55-23 45 14 54-45 52-20" fill="none" stroke="${P.gold}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        ${dot(931, 316, 9, P.paper)}${text(600, 520, "ANNUAL ADJUSTMENT HELPS PRESERVE PURCHASING POWER", 14, P.slate, 700, "middle")}`
    case "cola-method":
      return `${[
        { x: 145, label: "JUL–SEP", fill: P.paleBlue },
        { x: 390, label: "AVERAGE", fill: P.paper },
        { x: 635, label: "COMPARE", fill: P.paleGold },
        { x: 880, label: "ADJUST", fill: P.navy },
      ].map(({ x, label, fill }, index) =>
        `${card(x, 250, 180, 205, fill, 20)}
          ${index === 0
            ? `<rect x="${x + 42}" y="292" width="95" height="90" rx="10" fill="${P.paper}" stroke="${P.blue}" stroke-width="3"/>
              <path d="M${x + 42} 318h95" stroke="${P.blue}" stroke-width="6"/>
              ${[0, 1, 2].map(i => dot(x + 62 + i * 27, 345, 5, i === 2 ? P.gold : P.blue)).join("")}
              ${[0, 1, 2].map(i => `<path d="M${x + 59 + i * 28} 360h10" stroke="${P.line}" stroke-width="5" stroke-linecap="round"/>`).join("")}`
            : index === 1
              ? `<path d="M${x + 55} 358h70m-55-26h40m-28-26h16" stroke="${P.blue}" stroke-width="8" stroke-linecap="round"/>
                <path d="M${x + 90} 382v17m-30 0h60" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"/>`
              : index === 2
                ? `<rect x="${x + 38}" y="322" width="42" height="62" rx="8" fill="${P.blue}"/>
                  <rect x="${x + 102}" y="292" width="42" height="92" rx="8" fill="${P.gold}"/>
                  <path d="M${x + 30} 390h125" stroke="${P.line}" stroke-width="4"/>`
                : `<path d="M${x + 90} 295l45 25v45c0 30-20 48-45 60-25-12-45-30-45-60v-45z" fill="${P.paleBlue}"/>
                  <path d="M${x + 70} 360l14 14 27-32" fill="none" stroke="${P.green}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`}
          ${text(x + 90, 425, label, 14, index === 3 ? P.paper : P.navy, 700, "middle")}`
      ).join("")}
      ${[325, 570, 815].map(x => `<path d="M${x} 345h35m-12-12 12 12-12 12" fill="none" stroke="${P.gold}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}`
    case "medicare-costs":
      return `${card(205, 145, 790, 390)}${card(255, 210, 370, 235, P.paleBlue, 18)}
        <circle cx="310" cy="270" r="32" fill="${P.navy}"/><path d="M310 251v38m-19-19h38" stroke="${P.paper}" stroke-width="9" stroke-linecap="round"/>
        ${text(360, 268, "MEDICARE", 25, P.navy, 700)}${text(285, 345, "PART B", 21, P.blue, 700)}
        ${line(285, 375, 565, 375, "#b3c9e8", 3)}${text(285, 414, "2027", 20, P.slate, 600)}
        ${card(670, 208, 270, 70)}${text(705, 253, "Premium", 18, P.slate, 600)}${text(920, 253, "$209.40", 20, P.navy, 700, "end")}
        ${card(670, 298, 270, 70)}${text(705, 343, "Deductible", 18, P.slate, 600)}${text(910, 343, "$292", 22, P.navy, 700, "end")}
        ${card(670, 388, 270, 70, P.paleGold)}${text(705, 433, "Plan ahead", 19, P.navy, 700)}${dot(910, 423, 13, P.gold)}`
    case "cola-history":
      return `${card(175, 150, 850, 380)}${text(220, 212, "BENEFIT ADJUSTMENTS OVER TIME", 16, P.slate, 700)}
        ${chartGrid(235, 250, 730, 200, 4, 8)}
        ${[350, 420, 335, 385, 275, 310, 245, 290, 205].map((height, i) => {
          const x = 265 + i * 75
          return `<rect x="${x}" y="${450 - height / 2}" width="34" height="${height / 2}" rx="7" fill="${i === 8 ? P.gold : i % 2 ? P.blue : P.navy}" opacity="${i === 8 ? 1 : 0.84}"/>`
        }).join("")}
        ${text(265, 485, "1975", 16, P.slate)}${text(865, 485, "2027", 16, P.slate)}${line(250, 460, 955, 460, P.line, 3)}`
    case "ssdi-assets":
      return `${card(170, 155, 860, 370)}<path d="M250 335 L435 200 L620 335 V470 H250Z" fill="${P.paleBlue}" stroke="${P.blue}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M390 470 V365 H480 V470" fill="${P.paper}" stroke="${P.blue}" stroke-width="4"/>
        <path d="M290 355h62v58h-62zM520 355h62v58h-62z" fill="${P.paper}" stroke="${P.blue}" stroke-width="4"/>
        ${card(690, 220, 255, 160, P.paper, 24)}<path d="M715 265h205" stroke="${P.line}" stroke-width="6" stroke-linecap="round"/>
        <path d="M715 300h130" stroke="${P.line}" stroke-width="6" stroke-linecap="round"/>
        <path d="M820 390 l-38 28v49c0 34 29 54 61 67 32-13 61-33 61-67v-49l-38-28-23-8z" fill="${P.paleGreen}" stroke="${P.green}" stroke-width="5"/>
        <path d="M817 462l17 17 34-40" fill="none" stroke="${P.green}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        ${coin(705, 450, 38)}`
    case "claiming-ages":
      return `${card(145, 145, 910, 390)}${text(195, 205, "CLAIMING AGE CHANGES YOUR MONTHLY BENEFIT", 16, P.slate, 700)}
        ${chartGrid(235, 255, 730, 190, 4, 4)}
        <rect x="295" y="350" width="130" height="96" rx="14" fill="${P.blue}"/><rect x="535" y="290" width="130" height="156" rx="14" fill="${P.gold}"/><rect x="775" y="240" width="130" height="206" rx="14" fill="${P.navy}"/>
        ${text(360, 330, "62", 25, P.navy, 700, "middle")}${text(600, 270, "67", 25, P.navy, 700, "middle")}${text(840, 220, "70", 25, P.navy, 700, "middle")}
        ${line(250, 462, 955, 462, P.line, 3)}${text(360, 493, "EARLY", 14, P.slate, 700, "middle")}${text(600, 493, "FULL", 14, P.slate, 700, "middle")}${text(840, 493, "DELAYED", 14, P.slate, 700, "middle")}`
    case "disability-application":
      return `${card(250, 135, 690, 405)}<path d="M430 135v-18h330v18" fill="none" stroke="${P.blue}" stroke-width="6" stroke-linecap="round"/>
        ${text(330, 205, "APPLICATION RECORD", 18, P.slate, 700)}
        ${[265, 340, 415].map((y, i) => `<rect x="330" y="${y}" width="38" height="38" rx="10" fill="${i === 2 ? P.paleGold : P.paleGreen}" stroke="${i === 2 ? P.gold : P.green}" stroke-width="3"/><path d="M340 ${y + 19}l9 9 15-19" fill="none" stroke="${i === 2 ? P.gold : P.green}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M395 ${y + 10}h${i === 1 ? 300 : 350}m0 18h${i === 0 ? 240 : 280}" stroke="${P.line}" stroke-width="5" stroke-linecap="round"/>`).join("")}
        ${card(750, 205, 135, 90, P.paleBlue, 16)}${text(818, 260, "SSA", 26, P.navy, 700, "middle")}
        ${line(818, 300, 818, 338, P.blue, 5)}${dot(818, 345, 8, P.gold)}${text(595, 495, "GATHER  •  APPLY  •  FOLLOW UP", 16, P.slate, 700, "middle")}`
    case "early-retirement":
      return `${card(170, 145, 860, 390)}<circle cx="385" cy="335" r="140" fill="${P.paleBlue}" stroke="${P.blue}" stroke-width="6"/>
        <circle cx="385" cy="335" r="112" fill="${P.paper}" stroke="#b3c9e8" stroke-width="3"/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${385 + Math.cos(i * Math.PI / 3) * 92} ${335 + Math.sin(i * Math.PI / 3) * 92}l${Math.cos(i * Math.PI / 3) * 14} ${Math.sin(i * Math.PI / 3) * 14}" stroke="${P.blue}" stroke-width="4" stroke-linecap="round"/>`).join("")}
        <path d="M385 335v-75M385 335l52 24" stroke="${P.navy}" stroke-width="8" stroke-linecap="round"/>${dot(385, 335, 9, P.gold)}
        ${text(385, 504, "AGE 62", 20, P.navy, 700, "middle")}
        ${chartGrid(620, 240, 335, 205, 4, 4)}<path d="M635 275 L725 330 L805 350 L940 405" fill="none" stroke="${P.gold}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        ${line(620, 448, 960, 448, P.line, 3)}${text(790, 490, "EARLIER CLAIM  •  LOWER MONTHLY CHECK", 14, P.slate, 700, "middle")}`
    case "early-claiming-comparison":
      return `${card(155, 155, 890, 370)}${text(600, 210, "MONTHLY BENEFIT BY CLAIMING AGE", 16, P.slate, 700, "middle")}
        ${chartGrid(250, 245, 700, 205, 4, 4)}
        <rect x="320" y="325" width="115" height="125" rx="14" fill="${P.blue}"/>
        <rect x="545" y="275" width="115" height="175" rx="14" fill="${P.gold}"/>
        <rect x="770" y="225" width="115" height="225" rx="14" fill="${P.navy}"/>
        ${text(377, 305, "70%", 23, P.navy, 700, "middle")}${text(602, 255, "100%", 23, P.navy, 700, "middle")}${text(827, 205, "124%", 23, P.navy, 700, "middle")}
        ${line(275, 465, 925, 465, P.line, 3)}
        ${text(377, 497, "AGE 62", 16, P.slate, 700, "middle")}${text(602, 497, "AGE 67 • FULL", 16, P.slate, 700, "middle")}${text(827, 497, "AGE 70", 16, P.slate, 700, "middle")}`
    case "ssi-eligibility":
      return `${card(170, 155, 860, 370)}${card(240, 225, 295, 220, P.paleGold, 28)}
        <path d="M320 260h135l-15 135H335z" fill="${P.paper}" stroke="${P.gold}" stroke-width="5"/>
        <path d="M333 282h108" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"/>${coin(385, 345, 34)}${text(385, 490, "RESOURCES", 16, P.slate, 700, "middle")}
        ${card(635, 208, 300, 240)}${text(685, 258, "SSI REVIEW", 17, P.slate, 700)}
        ${[292, 345, 398].map(y => `<circle cx="685" cy="${y}" r="15" fill="${P.paleGreen}" stroke="${P.green}" stroke-width="3"/><path d="M677 ${y}l7 7 11-14" fill="none" stroke="${P.green}" stroke-width="3.5" stroke-linecap="round"/><path d="M720 ${y}h165" stroke="${P.line}" stroke-width="6" stroke-linecap="round"/>`).join("")}`
    case "tax-withholding":
      return `${card(180, 150, 840, 380)}${card(245, 205, 360, 275, P.paper, 16)}
        ${text(285, 250, "TAX ESTIMATE", 18, P.navy, 700)}${line(285, 275, 555, 275, P.line, 3)}
        ${[0, 1, 2, 3].map(i => `<path d="M285 ${310 + i * 38}h${190 + (i % 2) * 55}" stroke="${P.line}" stroke-width="5" stroke-linecap="round"/>`).join("")}
        ${card(700, 205, 215, 275, P.navy, 26)}<rect x="730" y="240" width="155" height="60" rx="12" fill="${P.paleBlue}"/>
        ${text(807, 279, "WITHHOLD", 16, P.navy, 700, "middle")}
        ${[0, 1, 2].map(i => `<rect x="735" y="${330 + i * 43}" width="145" height="9" rx="5" fill="#46608a"/><circle cx="${[790, 840, 765][i]}" cy="${334 + i * 43}" r="14" fill="${i === 1 ? P.gold : P.paper}"/>`).join("")}
        ${coin(650, 435, 36)}`
    case "delayed-credits":
      return `${card(170, 145, 860, 390)}${text(225, 205, "MONTHLY BENEFIT CAN GROW WHEN YOU WAIT", 16, P.slate, 700)}
        ${chartGrid(245, 250, 710, 210, 4, 5)}<path d="M275 420 C390 410 440 380 520 360 S660 315 735 290 S850 240 930 230" fill="none" stroke="${P.blue}" stroke-width="8" stroke-linecap="round"/>
        ${[275, 520, 735, 930].map((x, i) => dot(x, [420, 360, 290, 230][i], 11, i === 3 ? P.gold : P.blue)).join("")}
        ${card(835, 178, 125, 60, P.paleGold, 18)}${text(898, 217, "70", 23, P.navy, 700, "middle")}
        ${text(265, 490, "62", 17, P.slate, 700)}${text(930, 490, "70", 17, P.slate, 700, "end")}`
    case "benefit-estimate":
      return `${card(175, 140, 850, 395)}${card(235, 195, 335, 275, P.paleBlue, 18)}
        ${text(280, 245, "BENEFIT STATEMENT", 17, P.slate, 700)}${line(280, 270, 520, 270, "#b3c9e8", 3)}
        ${[0, 1, 2].map(i => `<rect x="285" y="${302 + i * 42}" width="${[160, 205, 235][i]}" height="12" rx="6" fill="${i === 2 ? P.gold : P.blue}" opacity=".82"/>`).join("")}
        ${text(280, 445, "MONTHLY ESTIMATE", 15, P.slate, 700)}
        ${chartGrid(660, 240, 275, 205, 4, 4)}<path d="M675 405l76-52 62 22 107-103" fill="none" stroke="${P.blue}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        ${dot(920, 272, 11, P.gold)}${coin(610, 445, 35)}`
    case "survivor-benefits":
      return `${card(165, 145, 870, 390)}<path d="M255 360c30-140 130-205 235-205s205 65 235 205" fill="${P.paleBlue}" stroke="${P.blue}" stroke-width="5"/>
        <circle cx="390" cy="290" r="49" fill="${P.navy}"/><path d="M310 445c8-75 38-110 80-110s73 35 80 110" fill="${P.navy}"/>
        <circle cx="550" cy="302" r="42" fill="${P.gold}"/><path d="M480 445c8-66 35-98 70-98s62 32 70 98" fill="${P.gold}"/>
        ${line(670, 260, 890, 260, P.line, 5)}${line(670, 330, 850, 330, P.line, 5)}${line(670, 400, 920, 400, P.line, 5)}
        ${dot(910, 260, 10, P.blue)}${dot(870, 330, 10, P.gold)}${coin(760, 465, 33)}`
    case "dual-benefits":
      return `${card(165, 145, 870, 390)}${card(245, 215, 250, 170, P.paleBlue, 20)}${card(415, 295, 250, 170, P.paleGold, 20)}
        ${text(370, 270, "YOUR RECORD", 15, P.slate, 700, "middle")}${text(540, 350, "SURVIVOR", 15, P.slate, 700, "middle")}
        ${line(495, 300, 720, 350, P.blue, 6)}${line(665, 380, 720, 350, P.gold, 6)}
        <circle cx="760" cy="350" r="44" fill="${P.navy}"/><path d="M805 350h115" stroke="${P.navy}" stroke-width="8" stroke-linecap="round"/>
        ${card(867, 315, 68, 70, P.green, 14)}${text(901, 358, "$", 24, P.paper, 700, "middle")}
        ${text(760, 440, "ONE PAYMENT", 14, P.slate, 700, "middle")}`
    case "child-benefits":
      return `${card(170, 145, 860, 390)}<path d="M350 390c25-130 110-195 210-195s185 65 210 195" fill="${P.paleBlue}" stroke="${P.blue}" stroke-width="5"/>
        <circle cx="490" cy="300" r="50" fill="${P.navy}"/><path d="M415 435c8-75 36-112 75-112s67 37 75 112" fill="${P.navy}"/>
        <circle cx="660" cy="360" r="34" fill="${P.gold}"/><path d="M605 465c6-56 26-82 55-82s49 26 55 82" fill="${P.gold}"/>
        <path d="M805 330l-37 25v45c0 32 22 50 50 62 28-12 50-30 50-62v-45l-31-22-19-6z" fill="${P.paleGreen}" stroke="${P.green}" stroke-width="4"/>
        <path d="M804 394l12 12 23-28" fill="none" stroke="${P.green}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
    case "ssi-application":
      return `${card(180, 150, 840, 380)}${[0, 1, 2].map(i => {
        const x = 255 + i * 260
        return `${card(x, 245, 200, 175, i === 1 ? P.paleGold : P.paleBlue, 22)}
          <circle cx="${x + 100}" cy="295" r="24" fill="${i === 1 ? P.gold : P.blue}"/>
          ${text(x + 100, 304, String(i + 1), 22, P.paper, 700, "middle")}
          <path d="M${x + 44} 348h112M${x + 44} 375h82" stroke="${i === 1 ? "#ead38b" : "#b3c9e8"}" stroke-width="6" stroke-linecap="round"/>`
      }).join("")}
      ${line(455, 330, 505, 330, P.gold, 5)}${line(715, 330, 765, 330, P.gold, 5)}`
    case "fairness-act":
      return `${card(165, 145, 870, 390)}${card(245, 220, 265, 185, P.paleBlue, 20)}${card(690, 220, 265, 185, P.paleGold, 20)}
        ${text(378, 260, "PENSION", 16, P.slate, 700, "middle")}${text(822, 260, "BENEFITS", 16, P.slate, 700, "middle")}
        ${[0, 1, 2].map(i => `<path d="M285 ${305 + i * 34}h${[155, 185, 125][i]}M730 ${305 + i * 34}h${[155, 185, 125][i]}" stroke="${P.line}" stroke-width="6" stroke-linecap="round"/>`).join("")}
        <path d="M510 320h177" stroke="${P.blue}" stroke-width="6" stroke-linecap="round"/><path d="M665 304l20 16-20 16" fill="none" stroke="${P.blue}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="600" cy="400" r="38" fill="${P.paleGreen}" stroke="${P.green}" stroke-width="4"/><path d="M582 400l13 13 25-28" fill="none" stroke="${P.green}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        ${text(600, 495, "RULES UPDATED", 15, P.slate, 700, "middle")}`
    case "retirement-income":
      return `${card(165, 145, 870, 390)}${card(245, 230, 250, 170, P.paleBlue, 20)}${text(370, 273, "SOCIAL SECURITY", 15, P.navy, 700, "middle")}
        ${coin(370, 340, 28)}${card(705, 230, 250, 170, P.paleGold, 20)}${text(830, 273, "401(k)", 22, P.navy, 700, "middle")}
        ${[0, 1, 2, 3].map(i => `<rect x="${755 + i * 38}" y="${350 - i * 23}" width="24" height="${28 + i * 23}" rx="6" fill="${[P.gold, P.blue, P.navy, P.green][i]}"/>`).join("")}
        ${line(495, 320, 570, 320, P.blue, 6)}${line(705, 320, 630, 320, P.gold, 6)}
        <circle cx="600" cy="320" r="36" fill="${P.navy}"/><path d="M600 300v40m-20-20h40" stroke="${P.paper}" stroke-width="6" stroke-linecap="round"/>
        ${text(600, 465, "A COORDINATED INCOME PLAN", 15, P.slate, 700, "middle")}`
    case "state-connection-pause":
      return `${card(165, 155, 870, 385)}
        ${card(230, 230, 275, 190, P.paleBlue, 22)}
        ${text(367, 270, "SOCIAL SECURITY", 15, P.navy, 700, "middle")}
        ${card(280, 300, 175, 78, P.paper, 14)}
        ${text(367, 331, "INFORMATION", 12, P.slate, 700, "middle")}
        ${line(315, 353, 420, 353, "#b3c9e8", 5)}
        ${card(695, 230, 275, 190, P.paleGold, 22)}
        ${text(832, 270, "STATE CLAIMS", 15, P.navy, 700, "middle")}
        ${card(745, 300, 175, 78, P.paper, 14)}
        ${text(832, 331, "UNEMPLOYMENT", 11, P.slate, 700, "middle")}
        ${line(780, 353, 885, 353, "#ead38b", 5)}
        <path d="M505 325h58m74 0h58" stroke="${P.blue}" stroke-width="6" stroke-linecap="round" stroke-dasharray="8 12"/>
        <path d="M592 288l-23 37 23 37 23-37z" fill="${P.paleGold}" stroke="${P.gold}" stroke-width="4"/>
        <path d="M586 325h12" stroke="${P.navy}" stroke-width="5" stroke-linecap="round"/>
        <path d="M600 250l-37 23v42c0 31 16 53 37 68 21-15 37-37 37-68v-42z" fill="${P.paleGreen}" stroke="${P.green}" stroke-width="4"/>
        <path d="M584 310l12 12 21-25" fill="none" stroke="${P.green}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        ${text(600, 475, "TEMPORARY CONNECTION PAUSE", 14, P.slate, 700, "middle")}`
    case "replacement-card":
      return `${card(175, 150, 850, 380)}${card(280, 225, 390, 230, P.paleBlue, 24)}
        <circle cx="345" cy="300" r="38" fill="${P.blue}"/><path d="M290 405c7-54 27-81 55-81s49 27 56 81" fill="${P.blue}"/>
        ${line(430, 300, 610, 300, "#b3c9e8", 5)}${line(430, 350, 570, 350, "#b3c9e8", 5)}
        <path d="M800 230l-65 41v75c0 55 29 91 65 112 36-21 65-57 65-112v-75z" fill="${P.paleGreen}" stroke="${P.green}" stroke-width="5"/>
        <path d="M800 285v55m-25-27h50" stroke="${P.green}" stroke-width="8" stroke-linecap="round"/>
        <circle cx="800" cy="350" r="90" fill="none" stroke="${P.green}" stroke-width="3" stroke-dasharray="5 13"/>`
    case "medicare-eligibility":
      return `${card(165, 150, 870, 380)}${line(275, 355, 930, 355, P.line, 6)}
        ${[0, 1, 2, 3, 4].map(i => {
          const x = 300 + i * 145
          const age = [60, 62, 64, 65, 66][i]
          return `${dot(x, 355, age === 65 ? 17 : 10, age === 65 ? P.gold : P.blue)}${text(x, 405, String(age), 17, P.slate, 700, "middle")}`
        }).join("")}
        ${card(700, 205, 185, 92, P.paleGold, 20)}${text(792, 244, "UNDER 65", 15, P.navy, 700, "middle")}${text(792, 270, "may qualify", 15, P.slate, 600, "middle")}
        ${card(835, 315, 95, 80, P.navy, 18)}${text(882, 366, "65", 23, P.paper, 700, "middle")}
        <path d="M700 297v43" stroke="${P.gold}" stroke-width="4" stroke-dasharray="5 7"/>`
    case "maximum-benefit":
      return `${card(175, 145, 850, 390)}${chartGrid(240, 215, 700, 250, 4, 5)}
        ${[0, 1, 2, 3].map(i => `<rect x="${290 + i * 150}" y="${390 - i * 48}" width="90" height="${75 + i * 48}" rx="12" fill="${i === 3 ? P.gold : [P.paleBlue, "#9cb8dc", P.blue][i]}"/>`).join("")}
        ${dot(890, 230, 14, P.gold)}${text(890, 205, "MAX", 15, P.navy, 700, "middle")}
        ${line(255, 470, 950, 470, P.line, 3)}${text(600, 505, "MONTHLY BENEFIT", 15, P.slate, 700, "middle")}`
    case "earnings-test":
      return `${card(165, 145, 870, 390)}${text(225, 205, "WORK INCOME BEFORE FULL RETIREMENT AGE", 16, P.slate, 700)}
        ${chartGrid(245, 245, 490, 205, 4, 5)}
        ${[82, 124, 160, 196].map((height, i) => `<rect x="${285 + i * 105}" y="${450 - height}" width="56" height="${height}" rx="9" fill="${i === 3 ? P.gold : P.blue}" opacity="${i === 3 ? 1 : 0.84}"/>`).join("")}
        <path d="M255 330h475" stroke="${P.navy}" stroke-width="5" stroke-dasharray="12 10"/><text x="690" y="315" fill="${P.navy}" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" text-anchor="end">LIMIT</text>
        ${card(795, 255, 155, 155, P.paleBlue, 20)}${text(872, 310, "BENEFIT", 15, P.slate, 700, "middle")}
        ${line(830, 345, 915, 345, P.blue, 7)}${line(830, 370, 895, 370, P.gold, 7)}${text(600, 495, "WITHHOLDING RULES", 14, P.slate, 700, "middle")}`
    case "self-employment-tax":
      return `${card(165, 145, 870, 390)}${text(225, 205, "SELF-EMPLOYMENT TAX", 16, P.slate, 700)}
        ${card(245, 245, 385, 180, P.paleBlue, 22)}${dot(305, 305, 13, P.blue)}
        ${text(345, 313, "SOCIAL SECURITY", 17, P.navy, 700)}${text(305, 377, "12.4%", 29, P.blue, 700)}
        ${text(455, 377, "up to the wage base", 15, P.slate, 600)}
        ${card(680, 245, 285, 180, P.paleGold, 22)}${dot(735, 305, 13, P.gold)}
        ${text(770, 313, "MEDICARE", 17, P.navy, 700)}${text(735, 377, "2.9%", 29, P.gold, 700)}
        ${text(600, 485, "TWO CONTRIBUTIONS  •  ONE SELF-EMPLOYMENT RETURN", 14, P.slate, 700, "middle")}`
    case "account-dashboard":
      return `${card(165, 145, 870, 390)}<rect x="240" y="205" width="565" height="275" rx="22" fill="${P.navy}"/>
        <rect x="262" y="228" width="520" height="222" rx="12" fill="${P.paper}"/>
        ${text(300, 270, "MY SOCIAL SECURITY", 16, P.slate, 700)}
        ${chartGrid(305, 300, 250, 105, 3, 4)}<path d="M320 385l55-38 55 16 70-49 42 13" fill="none" stroke="${P.blue}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        ${card(590, 300, 155, 55, P.paleBlue, 12)}${line(610, 322, 715, 322, P.blue, 5)}${line(610, 338, 680, 338, P.line, 4)}
        ${card(590, 370, 155, 48, P.paleGold, 12)}${text(667, 401, "STATEMENT", 12, P.navy, 700, "middle")}
        <path d="M850 250l-46 29v54c0 40 22 67 46 83 25-16 46-43 46-83v-54z" fill="${P.paleGreen}" stroke="${P.green}" stroke-width="5"/>
        <path d="M831 330l15 15 26-31" fill="none" stroke="${P.green}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        ${line(390, 490, 660, 490, P.slate, 6)}`
    case "cola-basics":
      return `${card(165, 145, 870, 390)}<path d="M250 414 C360 378 430 405 520 345 S685 300 790 335 900 305 970 250" fill="none" stroke="${P.gold}" stroke-width="7" stroke-linecap="round"/>
        ${chartGrid(245, 220, 700, 245, 4, 5)}
        <path d="M250 440 C370 425 465 395 560 390 S745 350 850 365 915 340 970 320" fill="none" stroke="${P.blue}" stroke-width="8" stroke-linecap="round"/>
        ${[250, 520, 790, 970].map((x, i) => dot(x, [414, 345, 335, 250][i], 9, P.gold)).join("")}
        ${card(800, 170, 145, 54, P.paleGold, 16)}${text(872, 205, "CPI-W", 17, P.navy, 700, "middle")}
        ${text(600, 500, "INFLATION  •  BENEFIT ADJUSTMENT", 14, P.slate, 700, "middle")}`
    case "annual-changes":
      return `${card(165, 145, 870, 390)}${[
        { x: 235, y: 220, icon: "↗", label: "BENEFITS", fill: P.paleBlue, color: P.blue },
        { x: 535, y: 220, icon: "+", label: "HEALTH", fill: P.paleGreen, color: P.green },
        { x: 235, y: 365, icon: "%", label: "TAX", fill: P.paleGold, color: P.gold },
        { x: 535, y: 365, icon: "$", label: "PAYMENTS", fill: P.paleBlue, color: P.blue },
      ].map(({ x, y, icon, label, fill, color }) =>
        `${card(x, y, 250, 105, fill, 18)}${text(x + 44, y + 65, icon, 34, color, 700, "middle")}${text(x + 83, y + 63, label, 15, P.navy, 700)}`
      ).join("")}
      ${card(840, 235, 110, 125, P.navy, 18)}${text(895, 287, "2027", 19, P.paper, 700, "middle")}${text(895, 324, "UPDATE", 12, P.paleGold, 700, "middle")}
      ${line(790, 300, 832, 300, P.gold, 5)}`
    case "retirement-age":
      return `${card(165, 145, 870, 390)}${text(225, 205, "FULL RETIREMENT AGE BY BIRTH YEAR", 16, P.slate, 700)}
        ${line(260, 355, 940, 355, P.line, 6)}
        ${[0, 1, 2, 3, 4, 5].map(i => {
          const x = 285 + i * 125
          return `${dot(x, 355, i === 4 ? 17 : 10, i === 4 ? P.gold : P.blue)}${text(x, 405, `${[1958, 1960, 1962, 1964, 1966, 1968][i]}`, 15, P.slate, 700, "middle")}`
        }).join("")}
        ${card(690, 235, 225, 75, P.paleGold, 18)}${text(802, 282, "AGE 67", 24, P.navy, 700, "middle")}
        ${text(802, 465, "BIRTH YEAR DETERMINES YOUR FRA", 14, P.slate, 700, "middle")}`
    case "benefit-formula":
      return `${card(165, 145, 870, 390)}${[
        { x: 230, title: "EARNINGS", color: P.blue },
        { x: 510, title: "AIME", color: P.gold },
        { x: 790, title: "PIA", color: P.navy },
      ].map(({ x, title, color }) =>
        `${card(x, 245, 190, 170, P.paper, 20)}${[0, 1, 2].map(i => `<rect x="${x + 32}" y="${295 + i * 25}" width="${[110, 130, 90][i]}" height="10" rx="5" fill="${i === 2 ? color : P.line}"/>`).join("")}${text(x + 95, 455, title, 15, P.navy, 700, "middle")}`
      ).join("")}
      ${line(420, 330, 490, 330, P.blue, 6)}${line(700, 330, 770, 330, P.gold, 6)}
      <path d="M478 315l16 15-16 15M758 315l16 15-16 15" fill="none" stroke="${P.navy}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
    case "ssi-payments":
      return `${card(165, 145, 870, 390)}${card(225, 225, 250, 175, P.navy, 22)}
        <rect x="253" y="265" width="195" height="75" rx="12" fill="${P.paleBlue}"/><path d="M270 300h85" stroke="${P.blue}" stroke-width="5" stroke-linecap="round"/>
        ${coin(413, 303, 24)}${text(350, 445, "MONTHLY BENEFIT", 14, P.slate, 700, "middle")}
        ${card(590, 205, 305, 235, P.paper, 18)}<rect x="590" y="205" width="305" height="48" rx="18" fill="${P.paleGold}"/>
        ${text(742, 237, "2027 PAYMENT DATES", 15, P.navy, 700, "middle")}
        ${[0, 1, 2, 3].map(row => [0, 1, 2, 3, 4, 5, 6].map(col => dot(625 + col * 38, 290 + row * 34, 7, row === 0 && col === 4 ? P.gold : P.blue)).join("")).join("")}
        ${text(742, 475, "FEDERAL BENEFIT RATE", 14, P.slate, 700, "middle")}`
    case "taxable-benefits":
      return `${card(165, 145, 870, 390)}${text(225, 205, "PROVISIONAL INCOME", 16, P.slate, 700)}
        ${[0, 1, 2].map(i => `<rect x="260" y="${260 + i * 60}" width="${[280, 360, 440][i]}" height="42" rx="12" fill="${[P.paleBlue, P.paleGold, P.navy][i]}"/>`).join("")}
        ${text(290, 288, "SOCIAL SECURITY", 14, P.navy, 700)}${text(290, 348, "OTHER INCOME", 14, P.navy, 700)}${text(290, 408, "TAX-EXEMPT INTEREST", 14, P.paper, 700)}
        ${line(745, 280, 745, 430, P.gold, 6)}${dot(745, 280, 11, P.gold)}${dot(745, 355, 11, P.gold)}${dot(745, 430, 11, P.gold)}
        ${card(810, 250, 145, 185, P.paper, 18)}${text(882, 300, "TAX", 17, P.slate, 700, "middle")}
        ${[0, 1, 2].map(i => `<rect x="840" y="${330 + i * 25}" width="${[68, 88, 52][i]}" height="9" rx="5" fill="${i === 2 ? P.gold : P.line}"/>`).join("")}`
    case "spousal-benefits":
      return `${card(165, 145, 870, 390)}<circle cx="390" cy="295" r="43" fill="${P.navy}"/><path d="M320 440c8-72 34-108 70-108s62 36 70 108" fill="${P.navy}"/>
        <circle cx="535" cy="295" r="43" fill="${P.gold}"/><path d="M465 440c8-72 34-108 70-108s62 36 70 108" fill="${P.gold}"/>
        ${line(615, 300, 825, 300, P.blue, 6)}${line(615, 375, 825, 375, P.gold, 6)}
        ${dot(825, 300, 11, P.blue)}${dot(825, 375, 11, P.gold)}${line(825, 300, 895, 337, P.blue, 5)}${line(825, 375, 895, 337, P.gold, 5)}
        ${coin(930, 337, 35)}${text(460, 495, "TWO RECORDS  •  COORDINATED CLAIMING", 14, P.slate, 700, "middle")}`
    case "payment-schedule":
      return `${card(175, 145, 850, 390)}${card(270, 190, 660, 300, P.paper, 20)}
        <rect x="270" y="190" width="660" height="62" rx="20" fill="${P.navy}"/>
        ${text(600, 230, "2027 BENEFIT CALENDAR", 18, P.paper, 700, "middle")}
        ${["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day, i) => text(315 + i * 91, 285, day, 12, P.slate, 700, "middle")).join("")}
        ${[0, 1, 2, 3].map(row => [0, 1, 2, 3, 4, 5, 6].map(col => {
          const x = 315 + col * 91
          const y = 320 + row * 39
          return `${text(x, y, String(row * 7 + col + 1), 12, P.slate, 600, "middle")}${col === 3 && row < 3 ? dot(x, y + 10, 5, row === 2 ? P.gold : P.blue) : ""}`
        }).join("")).join("")}
        ${card(750, 430, 135, 40, P.paleGold, 14)}${text(817, 457, "WEDNESDAYS", 11, P.navy, 700, "middle")}`
    default:
      throw new Error(`Missing artwork for design "${scene}"`)
  }
}

function findArticlesArray(sourceFile) {
  let result
  function visit(node) {
    if (
      ts.isVariableDeclaration(node) &&
      node.name.getText(sourceFile) === "articles" &&
      node.initializer &&
      ts.isArrayLiteralExpression(node.initializer)
    ) {
      result = node.initializer
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  return result
}

function getStringProperty(article, name) {
  const property = article.properties.find(
    (item) => ts.isPropertyAssignment(item) && item.name.getText(sourceFile) === name,
  )
  return property && ts.isPropertyAssignment(property) && ts.isStringLiteral(property.initializer)
    ? property.initializer.text
    : undefined
}

function escapeXml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  })[character])
}

function makeSvg(categoryName, design) {
  const category = escapeXml(categoryName.toUpperCase())
  const { scene, alt } = design
  return {
    alt,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
      <defs>
        <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffefa"/><stop offset="1" stop-color="#f0eee7"/></linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="13" flood-color="#071530" flood-opacity=".08"/></filter>
      </defs>
      <rect width="1200" height="675" fill="${P.cream}"/>
      <circle cx="1110" cy="75" r="250" fill="${P.paleBlue}" opacity=".32"/>
      <circle cx="65" cy="635" r="190" fill="${P.paleGold}" opacity=".34"/>
      <path d="M0 530 C195 495 245 600 415 577 S710 511 890 557 1080 600 1200 545 V675 H0Z" fill="#eeece5" opacity=".58"/>
      <rect x="74" y="48" width="1052" height="579" rx="30" fill="url(#wash)" stroke="#e7e2d7" stroke-width="2" filter="url(#shadow)"/>
      <text x="112" y="105" fill="${P.blue}" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" letter-spacing="2.2">${category}</text>
      <rect x="108" y="126" width="46" height="5" rx="3" fill="${P.gold}"/>
      <g>${drawScene(scene)}</g>
      <circle cx="1075" cy="585" r="7" fill="${P.gold}" opacity=".75"/>
      <circle cx="1051" cy="585" r="4" fill="${P.blue}" opacity=".6"/>
    </svg>`,
  }
}

const articles = articlesArray.elements.filter(ts.isObjectLiteralExpression)
const missingDesigns = articles
  .map((article) => getStringProperty(article, "slug"))
  .filter((slug) => slug && !designs[slug])
const unusedDesigns = Object.keys(designs).filter(
  (slug) => !articles.some((article) => getStringProperty(article, "slug") === slug),
)

if (missingDesigns.length || unusedDesigns.length) {
  throw new Error(
    `Article artwork mismatch. Missing: ${missingDesigns.join(", ") || "none"}. ` +
    `Unused: ${unusedDesigns.join(", ") || "none"}.`,
  )
}

await mkdir(outputDirectory, { recursive: true })

for (const article of articles) {
  const slug = getStringProperty(article, "slug")
  const expectedImage = `/images/articles/${slug}.webp`
  if (getStringProperty(article, "image") !== expectedImage) {
    throw new Error(`Update the image path for "${slug}" to "${expectedImage}" before generating covers.`)
  }
  if (getStringProperty(article, "imageAlt") !== designs[slug].alt) {
    throw new Error(`The image alt text for "${slug}" does not match its artwork description.`)
  }
  const { svg } = makeSvg(getStringProperty(article, "category") ?? "SOCIAL SECURITY", designs[slug])
  const outputPath = path.join(outputDirectory, `${slug}.webp`)
  await sharp(Buffer.from(svg))
    .resize(1200, 675)
    .webp({ quality: 84, effort: 6 })
    .toFile(outputPath)
  console.log(`Created ${path.relative(root, outputPath)} (${designs[slug].alt})`)
}

for (const image of supportingImages) {
  if (!source.includes(`src="${image.source}" alt="${image.alt}"`)) {
    throw new Error(`The article content image metadata for "${image.name}" does not match its artwork.`)
  }
  const { svg } = makeSvg(image.category, image)
  const outputPath = path.join(outputDirectory, `${image.name}.webp`)
  await sharp(Buffer.from(svg))
    .resize(1200, 675)
    .webp({ quality: 84, effort: 6 })
    .toFile(outputPath)
  console.log(`Created ${path.relative(root, outputPath)} (${image.alt})`)
}
