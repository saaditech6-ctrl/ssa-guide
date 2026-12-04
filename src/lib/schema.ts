import { Article } from "@/lib/articles";

const BASE_URL = "https://www.socialsecurityguidecalc.com";

/**
 * يستخرج تلقائياً الأسئلة والأجوبة المحصورة داخل قسم الـ FAQ فقط
 */
export function generateFAQSchema(content: string) {
  const faqSectionMatch = content.match(
    /<h2\b[^>]*>[\s\S]*?(Frequently Asked Questions|FAQ)[\s\S]*?<\/h2>([\s\S]*)/i,
  );
  if (!faqSectionMatch) return null;

  const faqContent = faqSectionMatch[2].split(/<h2\b/i)[0];

  const faqRegex =
    /<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  const matches = [...faqContent.matchAll(faqRegex)];

  if (matches.length === 0) return null;

  const mainEntity = matches.map((match) => {
    const question = stripHtml(match[1]);
    const answer = stripHtml(match[2]);
    return {
      "@type": "Question",
        name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}

/**
 * يبني Article schema كامل ومطابق لشروط Google Rich Results
 */
export function generateArticleSchema(article: Article, url: string) {
  const imageUrl = article.image
    ? article.image.startsWith("http")
      ? article.image
      : `${BASE_URL}${article.image}`
    : `${BASE_URL}/og-image.png`

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription || article.excerpt,
    inLanguage: "en-US",
    articleSection: article.category,
    isAccessibleForFree: true,
    image: [imageUrl],
    author: {
      "@type": "Person",
      "@id": `${BASE_URL}/#amine-saadi`,
      name: "Amine Saadi",
      url: "https://www.amazon.com/author/aminesaadi",
      sameAs: [
        "https://www.amazon.com/author/aminesaadi",
        "https://www.facebook.com/amine.saadi.773/",
      ],
    },
    publisher: {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Social Security Guide Calc",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/logo.png`,
      },
    },
    datePublished: article.date,
    dateModified: article.lastUpdated,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  }
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, decimal: string) =>
      String.fromCodePoint(Number(decimal)),
    )
    .replace(/&#x([\da-f]+);/gi, (_, hexadecimal: string) =>
      String.fromCodePoint(Number.parseInt(hexadecimal, 16)),
    )
    .replace(/\s+/g, " ")
    .trim();
}