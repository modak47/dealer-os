# BikeBuyer UK: Phase 1 SEO results

**4 December 2026 — Phase 1 implemented, deployed to the separate Vercel review address and verified. No public-domain cutover or indexing activation.**

Phase 1 repairs technical SEO, migration handling, inaccurate metadata and narrowly reviewed content defects in the independent BikeBuyer app. The frozen implementation passed local checks and the fresh hosted audit below. Acceptance on the future custom domain remains a separate release step. The existing public WordPress website, domain, DNS, email records and billing have not been changed.

## Before and after

| Area | Before Phase 1 | Frozen Phase 1 implementation |
| --- | --- | --- |
| Original source inventory | 617 source URLs, including 199 purchase records | All 617 preserved: 604 HTML 200 destinations and 13 model-alias 301 responses. All 199 purchase detail URLs remain 200. |
| Purchase indexing | 199 genuine purchase pages eligible after future indexing activation | All 199 remain eligible; no blanket purchase noindex, case-study rewrite or invented transaction facts. |
| Taxonomy indexing | All 304 imported taxonomies would become eligible with the global indexing switch, despite all 304 legacy URLs being verified as noindex | All 304 default to noindex/follow: 291 served taxonomy pages and 13 redirects to canonical model archives. Commercial manufacturer and regional landings remain eligible. |
| Future canonical sitemap | 616 primary source URLs | 312 eligible primary canonical URLs, including all 199 purchases; valuation and 304 taxonomy routes excluded. |
| Separate Vercel stage | Deliberate noindex and zero sitemap URLs | Noindex and zero sitemap URLs retained. Public robots rules allow crawling so noindex can be read; APIs remain disallowed. |
| Canonical identity | Vercel address used for SEO identity; hostname migration not prepared | HTML canonical, Open Graph URL and structured page identity use `https://www.bikebuyeruk.co.uk`. Current customer/delivery origins remain separate. Future website-host redirects are gated until the approved cutover configuration. |
| Metadata accuracy | Same-day/unqualified UK collection wording on 49 effective descriptions; two unfinished summaries; misleading instant-valuation title |51 exact-guarded description corrections and one title correction. HTML, Open Graph, Twitter and structured page titles use effective content. |
| Regional headings | Horsham named Eastbourne; Hampshire and Oxfordshire named London | All three copied-place headings corrected. |
| Duplicated model tokens |103 purchase articles contained 111 blocks such as “AJS Cadwell 125 125” | Only exact recorded-model-plus-duplicated-cc tokens removed; models, mileages, places, condition wording and links preserved. |
| Detached/repeated sections |29 detached headings and 40 redundant H3-plus-paragraph sections across 20 regional landings |29 detached headings removed;40 complete duplicate sections removed. Earlier useful copies remain, with no new empty headings. The Bexhill article keeps its independently useful payment FAQ answer. |

The active route count is 604 rather than 617 because 13 spelling-equivalent model URLs now redirect; the original 617 records still exist in the pinned snapshot. Those 13 aliases are already within the 304 taxonomy group, so they are not subtracted again from the 312 future sitemap URLs.

## Redirects and migration coverage

The 71 legacy test cases cover 30 existing source/editorial aliases, 13 reviewed model aliases, 24 old archive-pagination URLs and four WordPress sitemap entrypoints. Destinations are bounded, queries are preserved where appropriate, and invalid archive numbers remain404. Old page-one aliases resolve to their archive root. Other old bike/blog pages use reviewed membership-overlap mappings into the new 17-page bike and four-page guide archives.

Model aliases consolidate spelling/spacing variants such as `bn125`/`bn-125` and `g310r`/`g-310-r`. The YZF-R6 merge retains the verified three-purchase union, including Swanley, Woking and Orpington. Broader make, model and location facets were not merged simply because their current purchase lists overlap.

The original public sitemap comparison still covers all 313 legitimate advertised URLs; `/test/` remains intentionally unpublished. This is not a claim that every historical external backlink has been discovered.

Homepage `?page=` parameters no longer create unbounded duplicate homepage titles and self-canonicals. Paginated archive canonicals, Open Graph URLs and JSON-LD page identifiers agree, including the actual page number.

## Content and presentation boundaries

All 27 manufacturer summaries now describe personal offers, collection across mainland England, Scotland and Wales by arrangement, and bank transfer before loading. Related contact, collection, urgent-sale and buying summaries use the same approved service facts. The six historical descriptions only drop “same-day” from their existing payment wording; they gain no new transaction assertion. Nine historical descriptions replace unqualified nationwide collection with mainland collection.

The duplicate-section overlay uses an explicit 20-path/40-section inventory. Removal requires the exact heading and paragraph, an earlier identical paragraph that will remain, no source or effective links, and no other body content. New content, links or loss of the earlier copy stops the operation for review. The overlay is idempotent. It does not deduplicate different pages, remove legitimate FAQ answers, rewrite regional templates or remove the 199 purchase pages’ common service endings.

Responsive image sizes now reflect their rendered contexts. The unchanged Inter font is preloaded and uses a metric-adjusted fallback. A 1200 × 630 branded social preview replaces unsuitable fallback imagery on pages without a primary photograph. Original photograph files, geometry, source captions/provenance and approved purchase images are preserved. No unlicensed van photograph or rejected generated motorcycle image enters the release. Hosted measurements below show the font-shift improvement; individual LCP samples do not establish field performance.

## Verified local evidence

- Final fresh `npm run lint`, `npm run typecheck` and `npm run verify:source` passed. Source verification reported 331 pinned entries, 617 records, 17 approved exceptions and no failures. Original hashes and previous approved revisions remain recorded.
- Final fresh `npm test` passed **133/133**. This replaces the earlier incomplete pipeline-log checkpoint. The focused content/archive/link run also passed 30 cases, including source immutability, all 199 purchase facts/mileages, exact metadata changes, idempotence, links and rejection of newly populated duplicate sections.
- `npm run build` passed with Next.js 16.4.6. Catchall rendering remains server-rendered and API behavior is unchanged.
- **128 distinct required browser cases passed across the full and targeted runs**, with one optional full-route sweep skipped. The earlier full run had 123 passes, one optional skip and one redirect-test harness failure caused by relative Location handling. That harness was fixed and the case passed in a fresh run; four additional regional checks then passed. This is combined evidence, not a claim of one clean 129-case run.
- Browser coverage includes the existing valuation stages, simulated photo failure/retry and receipt, navigation, legal/contact pages, hero/review/purchase controls, accessibility, fonts/images and SEO/migration states. The four new regional cases visit all 20 retained service landings at 1440 × 900, 1280 × 800, 768 × 1024 and 390 × 844.
- Final Horsham screenshots were human-reviewed at all four sizes with no material visual issue. Original approved references were not replaced. Lazy photos load by ordinary scrolling, with instant scrolling and settled animation frames for capture.
- The local 746-URL HTTP audit passed before the final cleanup and mapping correction. A fresh hosted 746-URL audit then passed on the frozen release, covering those final changes. The directed graph including pagination reaches all 604 served source pages; source model aliases remain preserved redirect URLs. Initial base-only apparent guide orphans were pagination false positives.
- Independent read-only checks verified30 API/static redirect-exemption vectors, consistent metadata across 617 records, 312 future eligible URLs, all 199 purchase eligibility and retention of all 331 original manifest hashes.

## Integration and data invariants

The source JSON and route registry bytes are unchanged. No purchase is deleted, no original photo is replaced, and no customer or transaction details are invented. Existing matched article links and the source-backed model/location memberships are retained, with verified unions for the model aliases.

This phase changes no Supabase schema, stored leads, outbox, photo retention, delivery credentials, registration-lookup configuration or signed worker authentication. No new real enquiry was submitted for these content/SEO changes. Failure alerts and customer email remain disabled and deferred.

The permanent Vercel origin continues to serve signed worker and frozen-photo URLs directly. Host redirects apply only to public GET/HEAD website requests and exempt API, Next assets, photo/asset paths and non-read methods. Private API cache/noindex protections and the photo-optimizer restriction remain in place.

## Main affected implementation files

Paths in this section are relative to `apps/bikebuyer-uk`.

- Content: `src/content/bike-buyer-phase-one-seo.ts`, `bike-buyer-staging.ts`.
- Taxonomy/model policy: `src/content/bike-buyer-seo-route-policy.ts`, `bike-buyer-model-aliases.ts`, `bike-buyer-source-archive.ts`, `site-snapshot.ts`.
- Migration/origins: `src/content/bike-buyer-redirects.ts`, `bike-buyer-migration.ts`, `site-deployment.ts`, `src/proxy.ts`, `next.config.ts`.
- Metadata/rendering: `src/components/bike-buyer/PreviewSeo.tsx`, `StagedPageTemplate.tsx`, `src/app/layout.tsx`, `robots.ts`, `sitemap.ts`.
- Font/image handling: `homepage-template.module.css`, responsive image configuration, and `public/bike-buyer/social-preview.svg`/`.png`.
- Evidence: phase-one content/SEO/route-policy tests, browser font/image and regional checks, the legacy-pagination fixture, `scripts/audit-phase-one-seo.mjs`, and the source-integrity manifest’s explicit exception history.

## Deployment, hosted acceptance and rollback

Code commit `a073fa85c8ee21ae758b4455b4751c220515c2e3` deployed automatically from the dedicated branch. Vercel deployment `dpl_C188vNMHrCsCjA6rMWcA3A4kJPT3` reached READY and was verified as the exact target of the permanent review alias before hosted acceptance. The final documentation commit changes no application bytes; its deployment identity is recorded in the accompanying private release verification artifact.

Publish only the dedicated BikeBuyer project/branch at `https://bikebuyer-uk-production.vercel.app/`. This phase does not attach domains, switch DNS, change billing or enable public indexing. Canonical identity being prepared for `www` does not mean the domain has moved.

A later cutover must explicitly coordinate the public, lead and VRM origins and indexing flag, while retaining `BBUK_DEPLOYMENT_ORIGIN`, permanent API/scheduler URLs and their immutable database identity. Keep the current public WordPress hosting and email DNS intact until that separately approved switch. Confirm the WordPress backup, DNS rollback target and real-domain enquiry/photo/VRM acceptance before switching; this phase does not establish those prerequisites.

The recorded pre-phase application baseline is commit `865994bb`, tagged `codex/bikebuyer-seo-phase1-rollback-20261204`. If the release fails hosted acceptance, redeploy the known-good application or make a reviewed revert on the dedicated branch. Do not rewrite unrelated DealerOS history, change database state, alter DNS/mail records or remove the permanent worker domain as part of an application rollback. See the accompanying [Phase 1 migration-readiness record](SEO-PHASE1-MIGRATION-READINESS.md) for migration evidence and the remaining cutover prerequisites.

## Remaining Phase 2 work

Commercial regional, manufacturer and guide pages remain separate. Search-intent mapping and any later consolidation need a deliberate editorial decision and query evidence. The generic “We Buy Any Bike” title wording and longer snippets remain a brand/conciseness review, not an automatic character-count failure.

Retain all 199 genuine purchase URLs and assess future enrichment case by case using verified purchase details. This phase does not invent missing dates/model years, replace generic case narratives, remove their service endings or automatically publish DealerOS leads. Promote taxonomy hubs selectively after usefulness and membership review, rather than enabling all 304 at once.

An existing Google-verification TXT record was observed on the public domain, but Search Console access, property ownership and performance/indexing evidence remain unverified. No analytics implementation or account change was performed. Before the public cutover, confirm access, preserve the verification record, capture the current search baseline and plan sitemap submission and monitoring for the approved canonical host.

This results report supersedes earlier pre-phase references to 616 future primary sitemap URLs, missing legacy redirects and absent host-redirect handling. Those older readiness notes remain historical evidence. Review-host acceptance is complete; the actual domain cutover and custom-domain acceptance remain separate work.

## Full hosted technical audit rerun

The GET-only crawl completed on 4 December 2026 at 14:33 UTC against `https://bikebuyer-uk-production.vercel.app`. It performed 746 distinct route checks with no failures. No indexing setting, production domain or database was changed to execute the audit.

| Check | Hosted Phase 1 result |
| --- | --- |
| Source URLs | 617 retained: 604 HTTP 200 HTML responses and 13 model-alias HTTP 301 responses |
| Pagination | 65 additional query URLs checked; valid pages render server-side; invalid and out-of-range pages return 404 |
| Historical redirects | All 71 reviewed cases return HTTP 301 to the expected destination, including both page-one canonical aliases |
| Metadata | No missing/invalid titles, descriptions or canonicals; no duplicate titles or descriptions across the 604 base pages; HTML/OG/Twitter/JSON-LD titles agree |
| Headings | Exactly one H1 on each checked HTML page, no heading-level gaps, and the three verified geographical errors absent |
| Crawlability and links | Real HTML anchors; zero broken internal route/fragment links or served-source orphans; maximum content depth 5 clicks |
| Pagination depth | Sequential next/previous traversal can reach 19 clicks; this is distinct from the 5-click content depth. Numbered pagination can be considered later without changing the preserved design in Phase 1. |
| Canonical identity | All checked base and paginated page identities resolve to intended WWW production URLs; image URLs remain on the working current origin |
| Review indexing | HTML meta robots and response headers remain noindex/follow; public HTML crawlable, API crawling disallowed; current sitemap has zero URLs and is not advertised |
| Future sitemap fixture | Actual generator evaluated in an isolated child process: 312 unique primary WWW URLs, including all 199 purchases; no network or configuration writes |
| Structured data | Organization, WebSite, Service and WebPage on 604 base pages; BreadcrumbList on 603; existing FAQPage on 14. Page-two WebPage IDs, URLs and final breadcrumbs match their canonical. |
| Images | Alt attributes and intrinsic dimensions present throughout the crawl; lazy off-screen images decode on scrolling; original source photographs retained |
| Social previews | Open Graph and Twitter metadata present; branded fallback PNG fetched directly from the review host and decoded at 1200 × 630 |
| Mobile/accessibility | 16 hosted route/viewport states and 20 screenshots reviewed; 8 automated axe scans report zero violations; no overflow, page/console errors or failed requests |
| Integration | Full 133-test suite passed; integration/API/server source unchanged. Existing synthetic receipt `BBUK-100003` returned HTTP 200, `delivered`, directly from the permanent API origin after deployment, without submitting or replaying an enquiry. |
| Release boundaries | All six other production deployment IDs unchanged; only Vercel review hostname attached; billing, protection and Git event flags unchanged. Existing public WordPress homepage remains HTTP 200 with its WWW canonical, and apex still redirects to WWW. |

The 312 figure is the **primary source sitemap count**, not every paginated URL. Six index-eligible archive families also expose 50 distinct subsequent pages; these have self-canonicals and crawlable pagination links and are intentionally outside the primary sitemap. The two noindex taxonomy pagination families expose another seven subsequent pages. Eight checked `?page=1` aliases canonicalize to their archive roots. This accounts for all 65 checked query URLs and gives 362 future index-eligible canonical pages including pagination. The sitemap need not list every crawlable pagination URL to discover the retained purchases and guides.

### Mobile performance comparison

Both earlier and new throttled samples used the hosted review origin, a fresh 390 × 844 Chrome context, CPU 4×, 1.6 Mbps download, 750 kbps upload and 150 ms latency.

| Route | Earlier LCP | New LCP | Earlier CLS | New CLS |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 1,652 ms | 1,708 ms | 0.001197 | 0 |
| Honda commercial page | 1,148 ms | 1,472 ms | 0.209873 | 0.0000174 |

The font-specific delayed-load tests independently reduced the tablet CLS from approximately 0.270 to 0.00162 and phone CLS from 0.210 to 0.0000174. Normal cold-context hosted CLS was zero across all 16 visual states. Blog thumbnails now request 384 px for a 361 px desktop slot, or 360 px for the checked tablet/phone slots, instead of 828 px.

LCP did not improve in these individual samples. Both new values remained below 2.5 seconds, but the sample count is too small to establish a regression or a general speed improvement. The crawl was running during hosted QA. The earlier measurements were transcribed from inline audit tool output because that audit prohibited file writes; no paired raw baseline trace exists. New measurements are saved privately. These are laboratory observations, not field Core Web Vitals or measured INP. Homepage hydration still produced a 513 ms long task and approximately 557 ms of summed over-50-ms blocking proxy; Honda's proxy was approximately 58 ms. No substantial caching or hydration redesign was performed.

## Remaining findings and decisions

| Priority | Remaining item | Impact and next action |
| --- | --- | --- |
| Critical | No unresolved Phase 1 code defect found in the frozen-source and hosted checks | Keep public indexing disabled until a separately approved domain release. Future-domain HTTP behavior is fixture-tested, not a completed live cutover. |
| High: cutover prerequisite | Search Console and analytics access/baselines unverified | Obtain authorized access to inspect existing rankings, indexed URLs, submitted sitemaps and conversion measurement. Use those records for migration monitoring and any further URL-consolidation decisions. No account, tracking or verification changes were made. |
| High: cutover prerequisite | Custom-domain/DNS, WordPress backup and real-domain form acceptance remain unexecuted | Follow the linked migration runbook after approval, preserving email DNS, signed workers, deployment origin and database identity. A staging receipt read is not a new real-domain end-to-end submission. |
| Medium: Phase 2 | Purchase content enrichment and manufacturer/location/guide overlap | Preserve all 199 purchases and established commercial landings. Review search intent and verified case facts before enrichment or any later consolidation. Source case articles still contain common service endings and lack verified dates/model years. Do not invent them. |
| Medium: performance follow-up | Homepage payload/hydration and deep sequential pagination | Measure real-user LCP/CLS/INP after lawful analytics/readiness decisions; consider a separately scoped payload or navigation improvement supported by evidence. No substantial caching work is included here. |
| Low | Snippet conciseness, editorial wording and selective taxonomy promotion | Review using Search Console query evidence and actual editorial value. Do not re-enable all 304 taxonomies or merge commercial pages automatically. |
