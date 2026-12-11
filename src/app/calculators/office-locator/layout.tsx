import type { Metadata } from "next"
import { faqs } from "./faq"

const BASE_URL = "https://www.socialsecurityguidecalc.com"
const PATH = "/calculators/office-locator"

const TITLE = "Social Security Office Near Me: ZIP Locator & Checklist"
const DESCRIPTION =
  "Find your local Social Security office by ZIP code with SSA's official locator, book an appointment, and print your document checklist."

export const metadata: Metadata = {
  // `absolute` skips the root template so the title is not doubled.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  keywords: [
    "social security office near me",
    "ssa office locator by zip code",
    "ssa office locator",
    "social security office locator",
    "ssa appointment checklist",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: "Social Security Guide Calc",
    locale: "en_US",
    type: "website",
    // A page-level openGraph replaces the root one, so images are repeated here.
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Social Security Office Locator & Visit Checklist",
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

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Calculators",
        item: `${BASE_URL}/calculators`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Social Security Office Visit Guide",
        item: `${BASE_URL}${PATH}`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
]

export default function OfficeVisitGuideLayout({
  children,
}: {
  children: React.ReactNode
}) {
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