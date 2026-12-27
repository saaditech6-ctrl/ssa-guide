import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Social Security Full Retirement Age Calculator" },
  description:
    "Find your Social Security full retirement age from your birth year and see how claiming before or after it can change your monthly benefit.",
  alternates: {
    canonical: "https://www.socialsecurityguidecalc.com/calculators/retirement-age",
  },

  keywords: [
    "Social Security full retirement age calculator",
    "Social Security FRA by birth year",
    "early retirement penalty calculator",
    "delayed retirement credits",
    "SSA retirement age chart",
  ],

  openGraph: {
    title: "Social Security Full Retirement Age Calculator",
    description:
      "Find your Full Retirement Age by birth year and understand how claiming earlier or later may affect your monthly benefit.",
    url: "https://www.socialsecurityguidecalc.com/calculators/retirement-age",
    siteName: "Social Security Guide Calc",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Social Security Full Retirement Age Calculator",
    description:
      "Find your Full Retirement Age by birth year and see how claiming earlier or later may affect your monthly benefit.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://www.socialsecurityguidecalc.com/calculators/retirement-age/#app",
        "name": "Social Security Full Retirement Age (FRA) Calculator",
        "url": "https://www.socialsecurityguidecalc.com/calculators/retirement-age",
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "author": {
          "@type": "Person",
          "@id": "https://www.socialsecurityguidecalc.com/#amine-saadi",
          "name": "Amine Saadi"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Social Security Guide Calc",
          "url": "https://www.socialsecurityguidecalc.com/"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.socialsecurityguidecalc.com/calculators/retirement-age/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.socialsecurityguidecalc.com" },
          { "@type": "ListItem", "position": 2, "name": "Calculators", "item": "https://www.socialsecurityguidecalc.com/calculators" },
          { "@type": "ListItem", "position": 3, "name": "Full Retirement Age Calculator", "item": "https://www.socialsecurityguidecalc.com/calculators/retirement-age" }
        ]
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  )
}