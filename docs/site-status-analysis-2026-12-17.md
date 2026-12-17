# Social Security Guide Calc: website status and search visibility

**Assessment date:** December 17, 2026  
**Site:** https://www.socialsecurityguidecalc.com  
**Overall assessment:** The site has a sound crawlable foundation and is gaining search exposure, but it has a material indexing backlog, weak click-through on several high-impression topics, and an active AdSense “Low value content” policy issue. Correct the date inconsistency on a prominent 2027 article and review index exclusions before making broad SEO changes.

## Executive summary

| Area | Status | What the evidence says |
|---|---|---|
| Crawlability and SEO basics | Good | Live `robots.txt`, XML sitemap, canonical URLs, page metadata, and AI-readable `llms.txt` endpoints are present. The repository sitemap check passes with 59 unique routes. |
| Google indexing | Needs attention | The Dec. 14 coverage snapshot shows 71 indexed and 38 not indexed. Twenty of the 38 are “Crawled - currently not indexed” or “Discovered - currently not indexed”; the export does not identify their URLs. |
| Google organic search | Mixed / growing reach | GSC reports 36,273 impressions and 177 clicks for Jul. 10–Dec. 15. Monthly impressions rose, but the reported monthly CTR fell from 1.68% in partial July to 0.28% in partial December. |
| Search snippets and page intent | Improvement opportunity | Payment-schedule and office-locator searches earn substantial impressions but little or no traffic. |
| AI search visibility | Early signal | GSC’s generative AI feature report records 39 clicks and 2,749 impressions. A separate, likely Bing, export records citations, which are a different measure and should not be combined with GSC clicks. |
| Advertising | Blocked by policy review | The attached file named `ads.txt` is actually an AdSense “Low value content” policy notice. The live site’s `ads.txt` is a valid Google seller directive, so fixing the live seller file is not the issue shown by the attachment. |
| Content accuracy / trust | Clarify dates | The live 2027 COLA article says it was published May 5, 2026, but describes an SSA announcement made October 14, 2026. Show its publication and update dates clearly; change the original publication date only if its history is wrong. |

## Scope and evidence

This assessment combines the supplied exports, a spot-check of live public pages and technical endpoints, and a read-only review of the repository’s SEO and consent implementation. It is an evidence-led diagnostic, not a full legal, accessibility, content-fact, or Core Web Vitals audit.

The reports are dated December 17, but their data is not current through that date:

- Google Search Console (GSC) search and generative-AI exports end **December 15, 2026**.
- GSC indexing coverage ends **December 14, 2026**.
- The standalone search overview ends December 15; it is **likely Bing Webmaster Tools** based on its filename and schema, but its CSV has no console metadata to prove provenance.
- The IndexNow coverage CSV contains only one dated observation, **September 6, 2026**.

No URL-level table is present in the GSC coverage export. Thus the issue totals below are known, but the individual URLs responsible for the “not indexed” findings cannot be named from these attachments.

## 1. Search and AI performance

### Google Search: broadening reach, low overall CTR

The GSC Search Performance export is for the `www.socialsecurityguidecalc.com` property, web search, and July 10–December 15, 2026. Its chart totals are:

- **177 clicks**
- **36,273 impressions**
- **0.49% weighted CTR**

Impressions grew from **2,381 in partial July** to **11,387 in partial December**, while the reported monthly CTR moved from **1.68% to 0.28%**. December is not a full month. The pattern is consistent with increased exposure to more or broader queries without a corresponding increase in clicks; it does not, by itself, establish why CTR fell.

The exports’ query and page tables are incomplete subsets: the 1,000-row query export sums to only 22 clicks and 14,605 impressions, rather than the chart totals. Use the chart for overall totals and treat query/page rows as prioritization clues, not a complete account of traffic.

**High-opportunity GSC queries** (clicks / impressions / CTR / average position):

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---:|---:|---:|---:|
| social security payment schedule 2027 | 0 | 1,769 | 0.00% | 5.19 |
| 2027 social security full retirement age | 0 | 1,013 | 0.00% | 10.87 |
| social security office near me | 3 | 607 | 0.49% | 10.53 |
| ssa office locator | 0 | 452 | 0.00% | 11.67 |
| ssi payment schedule 2027 | 0 | 355 | 0.00% | 6.64 |

These are not all ranking failures: some terms have reported average positions near the first page, yet no clicks. Review whether the matching page directly answers the query, and improve the title and description to make the answer and date/year clear. Check live SERPs before changing titles; position and CTR are averages, not a guarantee of placement or clicks.

**Priority pages** in the GSC page export:

| Page | Clicks | Impressions | CTR | Avg. position |
|---|---:|---:|---:|---:|
| `/calculators/office-locator` | 15 | 4,966 | 0.30% | 17.31 |
| `/blog/social-security-payment-schedule-2027` | 4 | 3,619 | 0.11% | 5.64 |
| `/calculators/benefits-estimator` | 15 | 1,226 | 1.22% | 41.58 |
| `/blog/ssi-payment-amounts-2027` | 10 | 1,501 | 0.67% | 8.49 |
| `/blog/how-social-security-benefits-are-calculated` | 7 | 1,252 | 0.56% | 18.95 |
| `/blog/social-security-delayed-retirement-credits` | 2 | 1,518 | 0.13% | 21.25 |

The payment-schedule article is the clearest snippet/intent opportunity: it has 3,619 impressions and an average position of 5.64 but only four clicks. The office locator combines substantial demand with a lower average position and a 0.30% CTR; improve both its local usefulness and how its result is presented. Average positions vary by query, device, and time, so inspect query-to-page alignment rather than treating a page-level average as a fixed rank.

### Google generative AI features

The separate GSC AI-features export records **39 clicks, 2,749 impressions, and 1.42% CTR** over July 10–December 15. November was the strongest month in the supplied summary, with 16 clicks and 1,011 impressions.

Pages with AI-feature impressions/clicks include:

- `/blog/how-social-security-benefits-are-calculated`: 148 impressions, 5 clicks.
- `/calculators/office-locator`: 70 impressions, 3 clicks.
- Homepage: 66 impressions, 3 clicks.
- `/blog/social-security-spousal-benefits-complete-rules-chart`: 53 impressions, 3 clicks.

This is promising early visibility, but still a small traffic volume. Continue to make answers, assumptions, and official sources easy to identify; do not infer that AI citations or appearances guarantee conventional search rankings.

### Likely Bing Webmaster Tools exports

The standalone `SearchPerformanceOverview_All` CSV appears to be a separate search platform, likely Bing Webmaster Tools. It reports **238 clicks, 9,060 impressions, and 2.63% weighted CTR** over October 24–December 15. These totals do not reconcile with GSC because they are from a different likely console, time range, and reporting system. Keep platform totals separate until the source is confirmed in the account.

The separate AI performance CSV reports **2,164 citations** and a sum of **246 daily “Cited Pages” observations**. The cited-page sum is not a unique-page count; citations are not clicks and must not be added to GSC metrics. The citation peak was 177 on December 2.

The IndexNow coverage CSV has one September 6 snapshot: **159 submitted URLs, 17 indexed URLs, and 18 crawled URLs**. This is old and not directly comparable to GSC’s December 14 index count. Re-export a recent IndexNow/Bing status report before using it to evaluate current indexing.

The likely Bing overview reports an unusually high **80 clicks / 314 impressions from Morocco** versus **90 / 29,552 from the United States**. This is not proof of bot traffic. Validate against analytics, server/CDN logs, and known audiences before attributing the pattern or excluding traffic.

## 2. Indexing and crawl health

The latest GSC coverage chart shows **71 indexed pages and 38 not indexed pages** on December 14, with 1,575 impressions reported for that date. The not-indexed issue breakdown is:

| GSC issue | Pages | Interpretation |
|---|---:|---|
| Page with redirect | 12 | Usually expected if the destination is indexed and internal links/sitemap use the final URL. Check for redirecting URLs in the sitemap or internal links. |
| Excluded by `noindex` tag | 5 | Expected only where exclusion is intentional. |
| Alternate page with proper canonical tag | 1 | Usually expected if the canonical target is the preferred indexed URL. |
| Crawled - currently not indexed | 13 | Review for distinct value, duplication, rendering, and internal linking; Google crawled these but did not index them at report time. |
| Discovered - currently not indexed | 7 | Review discovery, crawl priority, internal links, and page value; Google knew of these but had not indexed them at report time. |

The ZIP gives issue counts but **no affected URLs**, so do not assign these counts to specific articles or routes without using GSC URL Inspection or exporting the issue examples.

Repository review confirms the sitemap is built from indexable static pages and articles, and that the state/city templates deliberately set `noindex`. The `/states` hub also renders `noindex, follow`. This makes omission of those pages from the sitemap consistent with the current code, but it conflicts with the “Local SEO Hub” positioning. Decide whether local pages are meant to be searchable: if yes, improve them with substantive, verifiable local utility before considering indexation; if no, keep them excluded and avoid implying they are SEO landing pages.

GSC indexing totals improved in proportion from **88 indexed / 79 not indexed on October 4** (52.7% of 167 tracked pages indexed) to **71 / 38 on December 14** (65.1% of 109 tracked pages indexed). The tracked total changed substantially, and the indexed-page count itself fell, so this is not evidence that a specific set of pages was newly indexed. Treat it as a better reported indexed share, then inspect URL-level changes.

### Technical crawl checks

The following checks passed in the reviewed repository/live site:

- `robots.txt` is reachable, allows the public site, disallows `/api/`, `/admin/`, `/private/`, and `/search`, and points to the sitemap.
- The live XML sitemap is reachable and presents canonical, public page URLs. `npm run check:sitemap` passes with **59 unique routes**; `npm run check:content` also passes for 31 articles and 58 app source files.
- The root page and sampled calculator/article pages render server-side page content and canonical metadata.
- The root layout supplies Organization, Person, and WebSite JSON-LD; sampled pages include canonical and social metadata.
- Both `/llms.txt` and `/llms-full.txt` are available.

These checks do not substitute for a live crawl of every sitemap URL, GSC URL Inspection, or a structured-data validation report.

## 3. Monetization and attached `ads.txt`

The supplied desktop file named `ads.txt` is **not an ads.txt file**. It contains an AdSense site-review notice: “We found some policy violations” and “Low value content,” with guidance to improve unique value, ongoing curation, and user interest. It has no seller directive.

By contrast, the live `https://www.socialsecurityguidecalc.com/ads.txt` returns:

```text
google.com, pub-7491932205215887, DIRECT, f08c47fec0942fa0
```

That seller line matches the publisher ID in the site’s AdSense account meta tag. The live file is therefore present and formatted as a Google seller record; it does **not** resolve the separate low-value-content policy notice. The supplied notice suggests ad serving is not approved pending review, but this assessment did not access the AdSense dashboard to confirm current account status.

**Recommended response:** treat the notice as a content/site-quality remediation, not an ads.txt formatting fix. Audit the pages that are genuinely thin or repetitive, strengthen original explanations and tools, ensure figures and assumptions are maintained and sourced, then request AdSense review when the site is ready. Approval is not guaranteed.

## 4. Content, trust, and experience corrections

### High priority: COLA article publication and update dates

The live article [`2027 Social Security COLA Is 3.6%`](https://www.socialsecurityguidecalc.com/blog/cola-updates) displays **May 5, 2026** as its publication date and exposes `article:published_time` as `2026-05-05`. Its content says SSA announced the 2027 COLA on **October 14, 2026**, and the article was modified December 12. The visible original publication date predates the announcement it reports. Verify the true publication history and correct the visible date and structured metadata together; retain the December update date as the modification date if accurate. Do not silently backdate or change the page’s substantive claims as part of this metadata correction.

The original date could still be accurate if the article began as a projection and was later revised. The implementation now labels publication and modification dates separately on article pages; preserve the May date if supported by the editorial history, and make sure the December modified date is visible and accurate.

### Privacy-policy freshness

The live privacy policy said “Last updated: August 25, 2026,” while the sitemap reported a later October 12 last-modified date. The policy has now been revised and both the visible date and sitemap date set to December 17, 2026. Pinterest is described as a click-through destination rather than an automatically loaded script, and the paid Gumroad guide is identified in the third-party service list. The site owner should still verify the stated country/controller identity, retention periods, and all processor descriptions against actual operations.

### Unverified 2026 law claim

Six articles asserted that a “Claiming Age Clarity Act” was enacted on November 20, 2026 as Public Law 119-144 and would rename Social Security claiming-age terms. The article cited an H.R. 5284 Congress.gov page that could not be accessed during review; the GovInfo lookup for the stated public-law number returned not found, and a Bing exact-title search returned no results. This does not establish that the claim is false, but it was not supportable from the available primary-source evidence. The claim and its purported terminology changes have been removed from the affected articles pending confirmation from an official enrolled act, Statutes at Large citation, or SSA notice.

### Minor content QA

The repository’s city dataset contained “BostonSocial Security guidance” without a space; this typo has been corrected. It was not a demonstrated cause of the indexing or performance results.

The live pages have positive trust elements: independent-site disclaimers, source links, dates on some guides, calculator limitations, and an About and Editorial Standards section. Preserve and make these easy to find, especially on high-impression YMYL pages. The Gumroad CTA is now labeled as an optional paid product sold by the site owner/author, and it appears after primary article/calculator content rather than before it.

## 5. Prioritized action plan

### P0 — Correct a factual trust signal

1. Verify the COLA article’s original publication date against its editorial history. The visible byline now distinguishes publication from update dates; change the original date and structured metadata only if the historical date is inaccurate.
2. Do not restore the claimed Claiming Age Clarity Act/Public Law 119-144 or its alleged new terminology unless an authoritative primary source confirms it.

### P1 — Triage the 20 Google crawl/index exclusions

3. Export the example URLs for all five GSC issue categories in Search Console and inspect them individually.
4. Check all 12 redirect URLs are intentionally redirected, absent from the sitemap, and not targeted by internal links.
5. Confirm the five `noindex` URLs and one canonical alternate are intentional and point to the intended destination.
6. Prioritize the 13 crawled-not-indexed and 7 discovered-not-indexed URLs for useful-content, duplication, renderability, and internal-link review. Fix underlying issues selectively; do not blanket-remove `noindex` or submit every URL for indexing.
7. Make an explicit decision on the state/city program: either keep it intentionally `noindex`, or improve local value and quality before changing its index strategy.

### P1 — Improve high-impression search landings

8. Review title/description, snippet accuracy, and query intent for the 2027 payment-schedule article and office locator first. Check that the page visibly answers the searched question, distinguishes 2026 vs. 2027 figures, and links to the relevant official source. The office-locator title/description now clarify that the ZIP tool is SSA’s official locator and this page is a visit guide.
9. Review the 2027 full-retirement-age page and SSI schedule coverage; validate current source data and add concise answers where they genuinely improve the landing page.
10. After changes, compare query/page clicks and weighted CTR over equivalent windows; do not treat position averages or one-day spikes as success criteria.

### P1 — Resolve the AdSense policy issue

11. Use the supplied “Low value content” notice as the actual advertising blocker. Review thin/template content and demonstrate sustained unique value before requesting another AdSense review. Keep the existing live seller record unless the authorized publisher/account changes.

### P2 — Validate reporting and quality controls

12. Confirm the standalone overview and AI citation export’s console in the source account; keep those platform metrics separate from GSC.
13. Refresh the single-row IndexNow report and validate the Morocco traffic anomaly against first-party analytics/logs.
14. Verify privacy-policy country/controller, retention, and processor statements against the site owner’s actual operations.
15. Establish a monthly routine: Search Console coverage examples, query/page CTR, stale annual figures, and source/date review for high-traffic pages.

## Bottom line

The site is not missing basic technical SEO plumbing: crawl directives, canonical metadata, sitemap generation, and AI-readable resources are present, and repository content/sitemap checks pass. The most material current gaps are **20 pages Google knows about but has not indexed**, **low CTR on several high-impression query/page combinations**, and the **AdSense low-value-content review notice**. Address these with URL-specific diagnosis and substantive page improvements—not indiscriminate indexing changes. The COLA byline now distinguishes publication and update dates, and the unverified law claim has been removed pending an authoritative source. External account access and complete GSC issue URLs are still required to resolve the remaining account-level items.

## Source files reviewed

- `https___www.socialsecurityguidecalc.com_-Performance-on-Search-2026-12-17.zip` — GSC Web search performance, through Dec. 15.
- `https___www.socialsecurityguidecalc.com_-Performance-on-Search-Generative-AI-Features-2026-12-17.zip` — GSC generative AI features, through Dec. 15.
- `https___www.socialsecurityguidecalc.com_-Coverage-2026-12-17.zip` — GSC indexing coverage, through Dec. 14.
- `www.socialsecurityguidecalc.co_SearchPerformanceOverview_All_12_17_2026.csv` — likely Bing Webmaster Tools overview; source metadata absent.
- `www.socialsecurityguidecalc.co_AIPerformanceOverviewStats_12_17_2026.csv` — likely Bing Webmaster Tools AI citation overview; source metadata absent.
- `www.socialsecurityguidecalc.co_IndexNowIndexCoverageDatestats_12_17_2026.csv` — likely Bing/IndexNow coverage; one observation from Sept. 6.
- Desktop `ads.txt` attachment — AdSense “Low value content” notice, not an ads.txt directive.
- Live site pages/endpoints and repository files: `src/app/robots.ts`, `src/app/sitemap.ts`, `src/lib/site-index.ts`, `src/app/layout.tsx`, `src/app/privacy-policy/page.tsx`, `src/app/social-security-2027-numbers/page.tsx`, `src/lib/states.ts`, and `src/lib/cities.ts`.
