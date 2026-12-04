import type { Metadata } from "next";
import { BENEFITS_ESTIMATOR_FAQ } from "@/lib/benefits-estimator"

export const metadata: Metadata = {
  // العنوان المطور: يركز على "الحساب الدقيق" و "عدم الحاجة للتسجيل" لجذب النقرات
  title: { absolute: "2026 Social Security Benefits Estimator" },
  description:
    "Estimate benefits from birth year and earnings, compare claiming ages, and review AIME, PIA, and break-even results.",
  
  alternates: {
    canonical: "https://www.socialsecurityguidecalc.com/calculators/benefits-estimator",
  },

  // إضافة كلمات مفتاحية استراتيجية بناءً على محتوى الأداة
  keywords: [
    "Social Security calculator 2026",
    "estimate retirement benefits",
    "Social Security benefit estimator",
    "calculate my Social Security check",
    "PIA estimator 2026",
  ],

  // توحيد الهوية البصرية عبر وسائل التواصل الاجتماعي
  openGraph: {
    title: "2026 Social Security Benefits Estimator | Free & Instant",
    description:
      "Estimate your 2026 Social Security retirement benefit using official SSA bend points and your estimated earnings. Results are educational estimates, not an official SSA determination.",
    url: "https://www.socialsecurityguidecalc.com/calculators/benefits-estimator",
    siteName: "Social Security Guide Calc",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "2026 Social Security Benefits Estimator | Calculate Your Benefit",
    description:
      "Estimate your 2026 Social Security benefit in seconds using the published SSA PIA formula. No registration required.",
  },

  // إعدادات Robots المتقدمة لضمان أفضل ظهور في جوجل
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
};

export default function BenefitsEstimatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const baseUrl = "https://www.socialsecurityguidecalc.com"
  const pageUrl = `${baseUrl}/calculators/benefits-estimator`
  const description =
    "Estimate Social Security retirement benefits from birth year and covered earnings, compare claiming ages, and review the assumptions behind the educational result."
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}/#app`,
        "name": "Social Security Benefits Estimator",
        "description": description,
        "url": pageUrl,
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": 0,
          "priceCurrency": "USD"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}/#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
          { "@type": "ListItem", "position": 2, "name": "Calculators", "item": `${baseUrl}/calculators` },
          { "@type": "ListItem", "position": 3, "name": "Benefits Estimator", "item": pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}/#faq`,
        "mainEntity": BENEFITS_ESTIMATOR_FAQ.map((entry) => ({
          "@type": "Question",
          "name": entry.question,
          "acceptedAnswer": { "@type": "Answer", "text": entry.answer }
        }))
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
  );
}