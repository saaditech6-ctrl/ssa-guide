import Link from "next/link"
import { buildMetadata } from "@/lib/seo"

export const metadata = buildMetadata({
  title: "About Social Security Guide Calc",
  description: "Who runs Social Security Guide Calc, where its figures come from, how it is funded, and how to report an error.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="mb-8 text-3xl font-semibold text-slate-900 sm:text-4xl">About Social Security Guide Calc</h1>
      <div className="prose-article space-y-6 text-slate-700">
        <h2>Who runs this site</h2>
        <p>I am Amine Saadi, an independent writer. My goal is to explain Social Security and Medicare in plain English, especially for older readers. I hold no professional certification in this field and I am not affiliated with any agency or company that runs these programs, so every important figure should be checked against its official source. This site is an independent website. It is not part of or endorsed by the Social Security Administration, and it does not provide individual legal, tax or financial advice.</p>
        <h2>What you can do here</h2>
        <p>Use our <Link href="/calculators" className="underline">calculators</Link> to explore claiming ages, taxes, earnings limits and Medicare premiums, and our <Link href="/guides" className="underline">guides</Link> to understand the rules behind the results.</p>
        <h2>Where the figures come from</h2>
        <p>We rely on material from the SSA, CMS, Medicare.gov and the IRS. See our <Link href="/sources" className="underline">sources</Link>, <Link href="/methodology" className="underline">methodology</Link> and <Link href="/editorial-standards" className="underline">editorial standards</Link>. Estimates are not official benefit determinations.</p>
        <h2>How the site is funded</h2>
        <p>The owner sells an optional paid guide, and the site may show advertising. Details are in the <Link href="/ads-disclosure" className="underline">advertising disclosure</Link>.</p>
        <h2>Report an error</h2>
        <p>Email <a href="mailto:contact@socialsecurityguidecalc.com" className="underline">contact@socialsecurityguidecalc.com</a> with the page address and the official source that shows the correct information. You can also use the <Link href="/contact" className="underline">contact page</Link>.</p>
      </div>
    </div>
  )
}
