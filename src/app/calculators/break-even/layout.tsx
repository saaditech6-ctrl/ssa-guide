import type { Metadata } from "next"

const BASE_URL = "https://www.socialsecurityguidecalc.com"
const PAGE_URL = `${BASE_URL}/calculators/break-even`
const TITLE = "Social Security Break-Even Calculator (62 vs 67 vs 70)"
const DESCRIPTION =
  "Calculate your exact Social Security break-even age. Compare claiming at 62, 67, or 70 in real dollars and find your crossover point. Free & private."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  keywords: [
    "Social Security break-even calculator",
    "Social Security break even age",
    "claiming Social Security at 62 vs 70",
    "Social Security 62 vs 67 vs 70",
    "retirement break even analysis",
    "Social Security crossover age 2027",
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
        alt: "Social Security Break-Even Calculator",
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

export default function BreakEvenLayout({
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
        name: "Social Security Break-Even Calculator",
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
          { "@type": "ListItem", position: 3, name: "Break-Even Calculator", item: PAGE_URL },
        ],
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