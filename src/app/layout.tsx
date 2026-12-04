import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import Script from "next/script"
import { ConsentManager } from "@/components/consent/ConsentManager"
import { Inter, Playfair_Display } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
})

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.socialsecurityguidecalc.com"),
  applicationName: "Social Security Guide Calc",
  category: "Finance",
  title: {
    default: "Social Security Guide Calc",
    template: "%s",
  },
  description:
    "Free Social Security calculators, retirement planning guides, Medicare information, SSDI/SSI explanations, and benefits updates for 2026.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.socialsecurityguidecalc.com",
    siteName: "Social Security Guide Calc",
    title: "Social Security Guide Calc | 2026 Benefits, Medicare & Retirement Tools",
    description:
      "Free calculators and expert guides covering Social Security, retirement, Medicare, SSDI, SSI, survivor benefits, and tax planning.",
    images: [
      {
        url: "https://www.socialsecurityguidecalc.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Social Security Guide Calc & Calculators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Security Guide Calc | 2026 Benefits, Medicare & Retirement Tools",
    description:
      "Learn how Social Security benefits, Medicare, and retirement planning work with our expert guides and calculators.",
    images: ["https://www.socialsecurityguidecalc.com/og-image.png"],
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
  verification: {
    google: "nHGnLCeg0J1waRnIaR42OUCFqFfhAycWeh5LCBwIYgg",
    other: {
      "p:domain_verify": "9de708a92b4bcd24ddb7dfeb14f83046",
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.socialsecurityguidecalc.com/#organization",
        "name": "Social Security Guide Calc",
        "url": "https://www.socialsecurityguidecalc.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.socialsecurityguidecalc.com/logo.png",
        },
        "sameAs": ["https://www.facebook.com/amine.saadi.773/"],
      },
      {
        "@type": "Person",
        "@id": "https://www.socialsecurityguidecalc.com/#amine-saadi",
        "name": "Amine Saadi",
        "url": "https://www.amazon.com/author/aminesaadi",
        "sameAs": [
          "https://www.amazon.com/author/aminesaadi",
          "https://www.facebook.com/amine.saadi.773/"
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.socialsecurityguidecalc.com/#website",
        "name": "Social Security Guide Calc",
        "url": "https://www.socialsecurityguidecalc.com",
        "inLanguage": "en-US",
        "description":
          "Educational resources, calculators, and guides for Social Security, Medicare, retirement, and disability benefits in the United States.",
        "publisher": {
          "@id": "https://www.socialsecurityguidecalc.com/#organization",
        },
      },
    ],
  }

  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <Script id="google-consent-mode-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){window.dataLayer.push(arguments);};
            window.gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied'
            });
          `}
        </Script>
        <meta name="google-adsense-account" content="ca-pub-7491932205215887" />
        <meta
          name="msvalidate.01"
          content="D474F952B827672843EF3FDA7D4492FE"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col antialiased bg-white text-[#071530]">
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-[#e4b325] text-[#071530] px-4 py-2 rounded-md font-semibold z-50 shadow-md"
        >
          Skip to main content
        </a>
        
        <Header />
        
        <main id="main-content" className="flex-1">
          {children}
        </main>
        
        <Footer />
        <ConsentManager />
      </body>
    </html>
  )
}