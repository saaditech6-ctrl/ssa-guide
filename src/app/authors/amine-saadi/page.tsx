import type { Metadata } from "next";
import Link from "next/link";

const AUTHOR_URL = "https://www.socialsecurityguidecalc.com/authors/amine-saadi";

export const metadata: Metadata = {
  title: "Amine Saadi — Author & Founder | Social Security Guide Calc",
  description:
    "Editorial profile of Amine Saadi, founder and author behind Social Security Guide Calc calculators, methodology, sources, and retirement handbooks.",
  alternates: {
    canonical: AUTHOR_URL,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Amine Saadi",
  url: AUTHOR_URL,
  jobTitle: "Founder & Independent Retirement Guide Author",
  sameAs: ["https://www.amazon.com/author/aminesaadi"],
};

export default function AmineSaadiAuthorPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-600">
        <Link href="/" className="hover:underline">Home</Link>
        {" / "}
        <Link href="/about" className="hover:underline">About</Link>
        {" / "}
        <span className="font-medium text-neutral-900">Amine Saadi</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight">Amine Saadi</h1>
      <p className="mt-3 text-lg text-neutral-700">
        Founder of Social Security Guide Calc and author of plain-English reference guides on U.S.
        Social Security, Medicare, and retirement planning.
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Standards &amp; Documentation</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><Link href="/methodology" className="underline">Calculator Methodology</Link></li>
          <li><Link href="/sources" className="underline">Primary Government Sources</Link></li>
          <li><Link href="/editorial-standards" className="underline">Editorial Standards</Link></li>
          <li>
            <a
              href="https://www.amazon.com/author/aminesaadi"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Amazon Author Central Profile
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}