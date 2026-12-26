import Link from "next/link"

const columns: Record<string, [string, string][]> = {
  Calculators: [
    ["Benefits estimator", "/calculators/benefits-estimator"],
    ["Full retirement age", "/calculators/retirement-age"],
    ["Break-even age", "/calculators/break-even"],
    ["Taxes on benefits", "/calculators/tax-calculator"],
    ["Working while collecting", "/calculators/earnings-test"],
    ["All calculators", "/calculators"],
  ],
  Guides: [
    ["Getting started", "/guides/getting-started"],
    ["Retirement", "/guides/retirement"],
    ["Medicare", "/guides/medicare"],
    ["Disability", "/guides/disability"],
    ["2027 numbers", "/social-security-2027-numbers"],
    ["All guides", "/guides"],
  ],
  "About this site": [
    ["About the writer", "/about"],
    ["Editorial standards", "/editorial-standards"],
    ["Sources", "/sources"],
    ["Contact", "/contact"],
    ["Blog", "/blog"],
    ["Advertising disclosure", "/ads-disclosure"],
  ],
}

const legal: [string, string][] = [
  ["Privacy", "/privacy-policy"],
  ["Terms", "/terms"],
  ["Disclaimer", "/disclaimer"],
]

export function Footer() {
  return (
    <footer className="bg-[#071530] text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-xl font-bold text-white">Social Security Guide Calc</Link>
          <p className="mt-4 max-w-xs leading-7">Plain-English help with Social Security and Medicare, written by an independent writer.</p>
          <p className="mt-4"><a href="mailto:contact@socialsecurityguidecalc.com" className="break-all underline underline-offset-4 hover:text-white">contact@socialsecurityguidecalc.com</a></p>
          <p className="mt-3 flex gap-5">
            <a href="https://www.facebook.com/SocialSecurityGuideCalc" target="_blank" rel="me noopener noreferrer" className="underline underline-offset-4 hover:text-white">Facebook</a>
            <a href="/rss.xml" className="underline underline-offset-4 hover:text-white">RSS feed</a>
          </p>
        </div>
        {Object.entries(columns).map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className="mb-4 text-lg font-bold text-[#e4b325]">{title}</h2>
            <ul className="space-y-3">
              {links.map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <p className="max-w-3xl leading-7">
            This is an independent educational website. It is not affiliated with or endorsed by the Social Security Administration, Medicare or any government agency, and it does not give legal, tax or financial advice. Confirm important figures at{" "}
            <a href="https://www.ssa.gov/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#e4b325] underline">SSA.gov</a>.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} Social Security Guide Calc</p>
            <ul className="flex gap-6">
              {legal.map(([label, href]) => (
                <li key={href}><Link href={href} className="underline underline-offset-4 hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
