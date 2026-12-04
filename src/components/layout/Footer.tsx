import Link from "next/link"
import { Rss, Shield } from "lucide-react"

interface FooterLink {
  label: string
  href: string
}

const footerLinks: Record<string, FooterLink[]> = {
  Calculators: [
    {
      label: "Benefits Estimator",
      href: "/calculators/benefits-estimator",
    },
    {
      label: "Full Retirement Age",
      href: "/calculators/retirement-age",
    },
    {
      label: "Break-Even Analysis",
      href: "/calculators/break-even",
    },
    {
      label: "Medicare Cost",
      href: "/calculators/medicare-cost",
    },
    {
      label: "Social Security Tax",
      href: "/calculators/tax-calculator",
    },
    {
      label: "Earnings Test",
      href: "/calculators/earnings-test",
    },
    {
      label: "SSA Office Locator",
      href: "/calculators/office-locator",
    },
  ],

  Guides: [
    {
      label: "2027 Social Security Numbers",
      href: "/social-security-2027-numbers",
    },
    {
      label: "2027 Full Retirement Age Chart",
      href: "/social-security-full-retirement-age-chart",
    },
    {
      label: "Getting Started",
      href: "/guides/getting-started",
    },
    {
      label: "Retirement Benefits",
      href: "/guides/retirement",
    },
    {
      label: "Retirement Income Planning",
      href: "/retirement-income-planning",
    },
    {
      label: "Claiming Age Strategy",
      href: "/blog/social-security-age-62-vs-67-vs-70",
    },
    {
      label: "Disability Benefits",
      href: "/guides/disability",
    },
    {
      label: "Spousal Benefits",
      href: "/guides/spousal-benefits",
    },
    {
      label: "Medicare Guide",
      href: "/guides/medicare",
    },
    {
      label: "Medicare Enrollment",
      href: "/medicare-enrollment",
    },
    {
      label: "Medicare Cost Guide",
      href: "/blog/medicare-2027-costs-premiums-guide",
    },
    {
      label: "Avoid Benefit Taxes",
      href: "/guides/benefit-taxes",
    },
  ],

  Company: [
    {
      label: "About Us",
      href: "/about",
    },
    {
      label: "Why Trust Us",
      href: "/editorial-standards",
    },
    {
      label: "Advertising Disclosure",
      href: "/ads-disclosure",
    },
    {
      label: "Contact",
      href: "/contact",
    },
    {
      label: "Blog",
      href: "/blog",
    },
  ],

  Legal: [
    {
      label: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      label: "Disclaimer",
      href: "/disclaimer",
    },
    {
      label: "Terms of Use",
      href: "/terms",
    },
  ],
}

const socialLinks = [
  {
    label: "Facebook",
    shortLabel: "f",
    href: "https://www.facebook.com/amine.saadi.773/",
  },

]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#071530] text-white border-t border-white/10">
      {process.env.NEXT_PUBLIC_ADS_ENABLED === "true" && (
        <div className="border-b border-white/10 bg-[#0a1d33]">
          <div className="container-site mx-auto max-w-7xl px-4 py-3 text-xs text-slate-200 sm:text-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p>
                Independent educational resource • Not affiliated with SSA, Medicare, or any government agency • Ad-supported
              </p>
              <Link href="/ads-disclosure" className="font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2">
                Advertising disclosure
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MAIN FOOTER
      ========================================================= */}
      <div className="container-site max-w-7xl mx-auto px-4 py-12 sm:py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* =====================================================
              BRAND
          ===================================================== */}
          <div className="lg:col-span-2">

            <Link
              href="/"
              className="inline-flex items-center gap-3 group"
              aria-label="Social Security Guide Calc Home"
            >

              <div>
                <span className="font-playfair font-bold text-white text-lg block leading-tight">
                  Social Security Guide Calc
                </span>
              </div>
            </Link>

            {/* =================================================
                SOCIAL MEDIA
            ================================================= */}
            <div className="mt-6">

              <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
                Follow us
              </p>

              <div className="flex items-center gap-2">

                {socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={`Social Security Guide Calc on ${social.label}`}
                    title={social.label}
                    className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 hover:border-amber-400/40 transition-all"
                  >
                    <span
                      className={
                        social.label === "LinkedIn"
                          ? "text-[11px] font-bold"
                          : "text-sm font-bold"
                      }
                    >
                      {social.shortLabel}
                    </span>
                  </a>
                ))}


                {/* Blog */}
                <Link
                  href="/blog"
                  aria-label="Visit our blog"
                  title="Blog"
                  className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 hover:border-amber-400/40 transition-all"
                >
                  <Rss size={16} />
                </Link>

              </div>
            </div>

          </div>

          {/* =====================================================
              FOOTER LINK COLUMNS
          ===================================================== */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div
              key={section}
              className="space-y-4"
            >
              <h3 className="text-xs font-bold text-amber-400 tracking-widest uppercase">
                {section}
              </h3>

              <ul className="space-y-2.5">

                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}

              </ul>
            </div>
          ))}

        </div>
      </div>

      {/* =========================================================
          DISCLAIMER / TRUST SECTION
      ========================================================= */}
      <div className="border-t border-white/10 bg-black/20">

        <div className="container-site max-w-7xl mx-auto px-4 py-8">

          <div className="max-w-5xl text-xs text-slate-400 leading-relaxed space-y-3">

            <p>
              <strong className="text-slate-300">
                Important Disclaimer:
              </strong>{" "}
              Social Security Guide Calc is an independent educational
              website and is not affiliated with, endorsed by, authorized by,
              or sponsored by the U.S. Social Security Administration (SSA),
              the Centers for Medicare & Medicaid Services (CMS), or any other
              U.S. government agency.
            </p>

            <p>
              The information, calculators, estimates, and tools provided on
              this website are for educational and informational purposes only.
              They do not constitute legal, tax, financial, investment, or
              other professional advice. Information and calculations may
              change as laws, regulations, and government policies are updated.
            </p>

            <p>
              Always verify important benefit amounts, eligibility rules,
              deadlines, and policy information with official government
              sources before making financial or retirement decisions.
            </p>

            <p>
              Official Social Security information is available at{" "}
              <a
                href="https://www.ssa.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 underline underline-offset-2 hover:text-amber-200 transition-colors"
              >
                SSA.gov
              </a>
              .
            </p>

          </div>

          {/* =====================================================
              COPYRIGHT + LEGAL LINKS
          ===================================================== */}
          <div className="mt-7 pt-6 border-t border-white/5">

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

              <div className="flex items-center gap-2 text-xs text-slate-400 text-center sm:text-left">
                <Shield
                  size={14}
                  className="text-amber-400 shrink-0"
                />

                <span>
                  © {currentYear} Social Security Guide Calc.
                  All rights reserved.
                </span>
              </div>

              <nav
                aria-label="Legal navigation"
                className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs"
              >
                <Link
                  href="/privacy-policy"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Privacy
                </Link>

                <Link
                  href="/disclaimer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Disclaimer
                </Link>

                <Link
                  href="/terms"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Terms
                </Link>

                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </nav>

            </div>

          </div>

        </div>
      </div>

    </footer>
  )
}