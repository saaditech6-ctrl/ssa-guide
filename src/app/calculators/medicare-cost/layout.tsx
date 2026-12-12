import type { Metadata } from "next"

const BASE_URL = "https://www.socialsecurityguidecalc.com"
const PAGE_URL = `${BASE_URL}/calculators/medicare-cost`
const TITLE = "2026–2027 Medicare Cost & IRMAA Calculator"
const DESCRIPTION =
  "Estimate 2026 ($202.90) and 2027 ($209.40) Medicare Part B premiums, deductibles, and IRMAA surcharges for single or joint filers using official CMS brackets."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  keywords: [
    "Medicare cost calculator 2027",
    "Medicare Part B premium 2027",
    "IRMAA calculator 2027",
    "Medicare surcharge estimator",
    "calculate Medicare premiums by income",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Social Security Guide Calc",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "2026–2027 Medicare Cost & IRMAA Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

const MEDICARE_COST_FAQ = [
  {
    question: "Why does Medicare use my tax return from two years ago?",
    answer:
      "SSA uses your most recent verified federal tax return from the IRS, which is generally from two years prior (2024 income for 2026 premiums, and 2025 income for 2027 premiums).",
  },
  {
    question: "Can I lower my IRMAA surcharge if I retired?",
    answer:
      "Yes. If you experienced a qualifying life-changing event such as retirement, marriage, divorce, or loss of income, you can file Form SSA-44 to ask SSA to recalculate your Part B and Part D premiums.",
  },
  {
    question: "Does everyone pay $0 for Medicare Part A?",
    answer:
      "Most people pay $0 for Part A if they or their spouse paid Medicare payroll taxes for at least 40 quarters (about 10 years). Those with fewer quarters may pay a monthly Part A premium ($328 or $597/month in 2027).",
  },
]

export default function MedicareCostLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}/#app`,
        name: "Medicare Cost & IRMAA Calculator",
        description: DESCRIPTION,
        url: PAGE_URL,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: "USD",
        },
        author: {
          "@type": "Person",
          "@id": `${BASE_URL}/#amine-saadi`,
          name: "Amine Saadi",
        },
        publisher: {
          "@type": "Organization",
          "@id": `${BASE_URL}/#organization`,
          name: "Social Security Guide Calc",
          url: `${BASE_URL}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Calculators", item: `${BASE_URL}/calculators` },
          { "@type": "ListItem", position: 3, name: "Medicare Cost Calculator", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}/#faq`,
        mainEntity: MEDICARE_COST_FAQ.map((entry) => ({
          "@type": "Question",
          name: entry.question,
          acceptedAnswer: { "@type": "Answer", text: entry.answer },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  )
}