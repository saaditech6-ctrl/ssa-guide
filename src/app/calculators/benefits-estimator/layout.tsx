import type { Metadata } from "next"
import { BENEFITS_ESTIMATOR_FAQ } from "@/lib/benefits-estimator"

const BASE_URL = "https://www.socialsecurityguidecalc.com"
const PAGE_URL = `${BASE_URL}/calculators/benefits-estimator`
const TITLE = "2026–2027 Social Security Benefits Estimator (AIME & PIA)"
const DESCRIPTION =
  "Estimate your 2026–2027 Social Security retirement benefit from birth year and earnings. Compare claiming at 62, FRA, and 70 using official SSA bend points."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  keywords: [
    "Social Security calculator 2026",
    "Social Security calculator 2027",
    "Social Security benefit estimator",
    "estimate retirement benefits",
    "calculate my Social Security check",
    "AIME PIA calculator 2027",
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
        alt: "Social Security Benefits Estimator",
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

export default function BenefitsEstimatorLayout({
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
        name: "Social Security Benefits Estimator",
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
          { "@type": "ListItem", position: 3, name: "Benefits Estimator", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}/#faq`,
        mainEntity: BENEFITS_ESTIMATOR_FAQ.map((entry) => ({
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