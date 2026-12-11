import type { Metadata } from "next"

const BASE_URL = "https://www.socialsecurityguidecalc.com"
const PAGE_URL = `${BASE_URL}/calculators/earnings-test`
const TITLE = "2026–2027 Social Security Earnings Test Calculator"
const DESCRIPTION =
  "Estimate how working before Full Retirement Age affects your Social Security check using official 2026 ($24,480) and 2027 ($25,560) SSA earnings limits."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  keywords: [
    "Social Security earnings limit 2026",
    "Social Security earnings test 2027",
    "working while on Social Security calculator",
    "Social Security retirement earnings test",
    "SSA earnings test calculator",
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
        alt: "Social Security Earnings Test Calculator",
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

const EARNINGS_TEST_FAQ = [
  {
    question: "What earnings count?",
    answer:
      "Wages from employment and net earnings from self-employment count. Pensions, investment income, interest, and other unearned income are not included in this retirement earnings-test estimate.",
  },
  {
    question: "Which limit should I use?",
    answer:
      "Choose the under-FRA option if you remain below FRA for the entire year. Choose the year-of-FRA option if you reach FRA during that calendar year; the higher limit applies to earnings before the FRA month.",
  },
  {
    question: "Are withheld benefits lost?",
    answer:
      "No. SSA may adjust the benefit at FRA to credit months when benefits were withheld. The calculator does not estimate the timing or amount of that later adjustment.",
  },
  {
    question: "Does this estimate show my exact payment schedule?",
    answer:
      "No. It estimates annual withholding from your inputs. SSA determines the actual withholding schedule and benefit amount using your record.",
  },
]

export default function EarningsTestLayout({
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
        name: "Social Security Earnings Test Calculator",
        description: DESCRIPTION,
        url: PAGE_URL,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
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
          { "@type": "ListItem", position: 3, name: "Earnings Test", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}/#faq`,
        mainEntity: EARNINGS_TEST_FAQ.map((entry) => ({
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