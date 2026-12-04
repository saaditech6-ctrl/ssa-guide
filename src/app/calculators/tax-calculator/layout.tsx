import type { Metadata } from "next"

export const metadata: Metadata = {
  // العنوان المطور: يركز على "حساب المبلغ" وعام 2026 لجذب النقرات
  title: { absolute: "2026 Social Security Tax Calculator" },
  description:
    "Estimate how much of your Social Security benefits may be taxable using the IRS combined-income method.",
  
  // تحديث الرابط ليكون مطلقاً (Absolute) ومتوافقاً مع بنية الموقع الرسمية
  alternates: {
    canonical: "https://www.socialsecurityguidecalc.com/calculators/tax-calculator",
  },

  // إضافة كلمات مفتاحية استراتيجية لرفع سلطة الصفحة
  keywords: [
    "Social Security tax calculator 2026",
    "is Social Security taxable calculator",
    "IRS provisional income formula",
    "Social Security tax brackets 2026",
    "how to avoid tax on Social Security benefits",
  ],

  // توحيد الهوية البصرية لوسائل التواصل الاجتماعي مع وعود واضحة بالخصوصية
  openGraph: {
    title: "2026 Social Security Tax Calculator | Free & Private Tool",
    description:
      "Stop guessing! Calculate your federal tax exposure on Social Security benefits instantly using official 2026 IRS rules. No registration required.",
    url: "https://www.socialsecurityguidecalc.com/calculators/tax-calculator",
    siteName: "Social Security Guide Calc",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Is Your Social Security Taxable in 2026? Calculate Now",
    description:
      "Protect your retirement income. Use our free 2026 calculator to see if your benefits are subject to federal income tax.",
  },

  // إعدادات Robots المتقدمة لضمان أفضل ظهور بصري في جوجل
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

export default function TaxCalculatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const baseUrl = "https://www.socialsecurityguidecalc.com"
  const pageUrl = `${baseUrl}/calculators/tax-calculator`
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}/#app`,
        "name": "Social Security Tax Calculator",
        "description": "Estimate the taxable portion of Social Security benefits using the IRS combined-income method and your filing status.",
        "url": pageUrl,
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": 0,
          "priceCurrency": "USD"
        },
        "author": {
          "@type": "Person",
          "@id": `${baseUrl}/#amine-saadi`,
          "name": "Amine Saadi"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Social Security Guide Calc",
          "url": `${baseUrl}/`
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}/#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
          { "@type": "ListItem", "position": 2, "name": "Calculators", "item": `${baseUrl}/calculators` },
          { "@type": "ListItem", "position": 3, "name": "Tax Calculator", "item": pageUrl }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  )
}