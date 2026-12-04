# BikeBuyer UK Phase 1 SEO and migration readiness

Prepared 4 December 2026. This records the approved code changes and a future cutover runbook. It does **not** execute or authorize a domain, DNS, billing, production-environment or account change. Local and review-host validation are complete; the [results report](SEO-PHASE1-RESULTS.md) and private verification artifacts record the final hosted checks and deployment identity.

## Current state and scope

- The independent app remains on `https://bikebuyer-uk-production.vercel.app`. This is a production deployment on a separate pre-cutover address; the existing public WordPress website remains unchanged.
- SEO identity is prepared for `https://www.bikebuyeruk.co.uk` through `siteCanonicalOrigin()`. Canonical, social page and structured-data entity URLs use this intended identity independently of the current enquiry/delivery origin. Image asset URLs remain on the current delivery origin so they continue working before cutover.
- `BBUK_PUBLIC_ORIGIN`, `BBUK_LEADS_ORIGIN`, `BBUK_VRM_ORIGIN` and `BBUK_DEPLOYMENT_ORIGIN` remain `https://bikebuyer-uk-production.vercel.app`. `BBUK_PUBLIC_INDEXABLE` remains `false`. No environment value was changed for Phase 1.
- All **617 original source records and 199 purchases** remain preserved. Thirteen verified model-spelling aliases redirect to their canonical model archives, giving **604 canonical HTML routes**; the original alias records are retained in the source data.
- No original source JSON, original purchase record, database identity, API authentication, worker target or photo-delivery contract was changed. External failure alerts and customer confirmation email remain off.
- No custom domain, DNS, email DNS, billing plan, Search Console property or analytics configuration was changed.

This note supersedes the SEO-specific statements in the earlier [domain-readiness note](DOMAIN-READINESS.md) that described blocked public crawling, 616 indexable routes, absent host-redirect code and unresolved pagination/sitemap redirects. The earlier note's unexecuted domain, backup, acceptance and rollback requirements still apply.

## Indexing, crawlability and metadata policy

[Deployment policy](../../apps/bikebuyer-uk/src/content/site-deployment.ts) enables public indexing only when all three conditions hold: `VERCEL_ENV=production`, `BBUK_PUBLIC_INDEXABLE=true`, and `BBUK_PUBLIC_ORIGIN=https://www.bikebuyeruk.co.uk`. Current settings do not satisfy this gate.

[Robots](../../apps/bikebuyer-uk/src/app/robots.ts) allows public HTML crawling so crawlers can read `noindex`; `/api/` remains disallowed. While indexing is disabled, no sitemap is advertised and [the sitemap](../../apps/bikebuyer-uk/src/app/sitemap.ts) is empty. Public Vercel-host responses retain `X-Robots-Tag: noindex` even after a future cutover. API responses retain their private caching and indexing restrictions.

The exact **304 saved taxonomy routes** retain `noindex, follow` policy pending individual editorial review. A bounded read-only audit of the existing public site verified **304/304 HTTP 200 responses and 304/304 robots `noindex` directives** on 4 December 2026. This preserves observed legacy behavior; it does not indiscriminately noindex commercial manufacturer or location landing pages. The valuation form also remains outside the indexable sitemap. Future index-enabled tests expect **312 eligible canonical sitemap URLs**, not 616.

Phase 1 also normalizes unused homepage pagination queries, applies effective page titles consistently, and makes valid paginated metadata/structured-page URLs agree. Existing server-rendered articles, real anchor links, breadcrumbs, Organization/WebSite/WebPage/FAQ data and image provenance are retained. No invented LocalBusiness premises, ratings or service facts are introduced.

Implementation references: [route policy](../../apps/bikebuyer-uk/src/content/bike-buyer-seo-route-policy.ts), [source eligibility](../../apps/bikebuyer-uk/src/content/site-snapshot.ts), [metadata](../../apps/bikebuyer-uk/src/components/bike-buyer/PreviewSeo.tsx), and [migration redirects](../../apps/bikebuyer-uk/src/content/bike-buyer-migration.ts).

## Thirteen reviewed model aliases

Only model-spelling/WordPress duplicate-slug variants are consolidated. Commercial landings, towns, manufacturer facets and distinct models are not merged. Both forward archive links and inverse purchase-membership links participate in the canonical family's union; purchase records are not deleted or rewritten.

All paths below are beneath `/bike-model/`.

| Alias | Canonical model archive |
| --- | --- |
| `bn125/` | `bn-125/` |
| `er6-f/` | `er-6f/` |
| `er6-n/` | `er-6n/` |
| `g310r/` | `g-310-r/` |
| `goldstar-650/` | `gold-star-650/` |
| `gsxr-125/` | `gsx-r125/` |
| `gsxr-600/` | `gsx-r600/` |
| `gsxs-125/` | `gsx-s125/` |
| `v11-lemans/` | `v11-le-mans/` |
| `z-125-monkey/` | `z125-monkey/` |
| `mt-125-2/` | `mt-125/` |
| `yzf-r125-2/` | `yzf-r125/` |
| `yzf-r6-2/` | `yzf-r6/` |

The first twelve pairs have equal normalized model labels and equal original membership sets. The YZF-R6 pair required an additional review: both archive scopes mean the generic Yamaha YZF-R6, with no year/trim distinction. Swanley and Woking appear in both spellings; Orpington appears in the canonical spelling only. All three purchase headlines and article introductions independently identify Yamaha YZF-R6 600. The verified three-record union is retained and tested explicitly.

See the lightweight [alias list](../../apps/bikebuyer-uk/src/content/bike-buyer-model-aliases.ts), [membership resolver](../../apps/bikebuyer-uk/src/content/bike-buyer-source-archive.ts) and [focused tests](../../apps/bikebuyer-uk/tests/seo-route-policy.test.mjs).

## Historical redirect inventory: 71 explicit rules

| Rule family | Count | Behavior |
| --- | ---: | --- |
| Existing source/editorial aliases | 30 | One-hop HTTP 301 to the retained destination |
| Reviewed model aliases | 13 | HTTP 301 to the canonical family with preserved membership |
| WordPress sitemap entrypoints | 4 | HTTP 301 to `/sitemap.xml` |
| Old bike archive pages | 20 | HTTP 301 to a valid, content-matched replacement archive page |
| Old blog archive pages | 4 | HTTP 301 to a valid, content-matched replacement archive page |
| **Total** | **71** | Before general host/path/query normalization |

The verified XML entrypoints are `/sitemap_index.xml`, `/post-sitemap.xml`, `/page-sitemap.xml` and `/bike-sitemap.xml`. The old sitemap index advertises those three child filenames. These four intentional XML redirects are separate from the rule that preserves ordinary static assets on their original host.

Historical pages had ten entries per page; the replacement has twelve. The migration fixture records each old URL, initial status/Location, final status, title, actual linked source records, chosen target, overlap and ties. The two page-one URLs already return 301 to their archive roots; preserving those original canonical destinations takes precedence over body overlap. The remaining targets maximize retained-record overlap. Ties preserve identity where it is equally good, otherwise use the nearest valid target page number, with the lower page breaking an equal-distance tie. No nonexistent query page or homepage fallback is invented.

### Bike pagination

Old `/bike/page/N/` routes map as follows. A target of 1 means `/bike/`; other targets mean `/bike/?page=N`.

| Old page | New page | Old page | New page |
| ---: | ---: | ---: | ---: |
| 1 | 1 | 11 | 10 |
| 2 | 2 | 12 | 10 |
| 3 | 16 | 13 | 15 |
| 4 | 9 | 14 | 13 |
| 5 | 4 | 15 | 16 |
| 6 | 8 | 16 | 16 |
| 7 | 4 | 17 | 6 |
| 8 | 12 | 18 | 14 |
| 9 | 9 | 19 | 14 |
| 10 | 9 | 20 | 1 |

The formerly unresolved last pages have concrete content matches:

- Old page 18 → new page 14: Vespa Sprint 125 in Lancing, WK Bikes Scrambler 125 in Wandsworth, and Yamaha NMAX 125 in Chelsea.
- Old page 19 → new page 14: Yamaha MT-07 in Worthing and Yamaha NMAX 125 in Chelsea.
- Old page 20 → new page 1, `/bike/`: AJS Cadwell 125 in Pagham and Aprilia SR 125 GT in Barnet. This is a verified archive destination, not the website homepage.

Old bike page one returns 301 directly to `/bike/`; pages 2–20 return 200 directly. All twenty resolve to final 200 content. Their resolved listings contained **199 listing occurrences but only 109 distinct purchase URLs**, with substantial overlap between pages. The evidence does not claim that old pagination exposed all 199 distinct purchases. All 199 replacement purchase records and their direct URLs are retained independently.

### Blog pagination and bounds

| Old route | Replacement |
| --- | --- |
| `/blog/page/1/` | `/blog/` |
| `/blog/page/2/` | `/blog/` |
| `/blog/page/3/` | `/blog/?page=3` |
| `/blog/page/4/` | `/blog/?page=2` |

Old blog page one returns 301 directly to `/blog/`; pages 2–4 return 200 directly. All four resolve to final 200 content and expose 35 distinct matched guide links; the replacement retains all 37 guide records. Across both families, the source evidence is **22 direct 200 responses plus two initial canonical 301 responses, with all 24 resolving to final 200**. Old bike page 21 and blog page 5 returned 404. The resolver rejects those and larger legacy numbers, malformed numbers and unrelated/API routes. The replacement's own `?page=18` bike query remains out of bounds and 404.

Tracking parameters and repeated unrelated query values survive redirects; only the obsolete pagination value is replaced. Exported `LEGACY_ARCHIVE_PAGE_MAP`, `LEGACY_OLD_PAGINATION_BOUNDS` and `LEGACY_PAGINATION_BOUNDS` make the old 20/4 and new 17/4 bounds explicit. The full evidence remains [test-only](../../apps/bikebuyer-uk/tests/fixtures/legacy-archive-pagination-20261204.json); it is not imported into the proxy bundle.

## Future cutover runbook — not executed

1. Obtain explicit approval for the actual domain/DNS/environment cutover and resolve the previously deferred hosting/billing suitability decision. Confirm a restorable backup of the current WordPress database, uploads and configuration, plus current DNS and rollback destinations. The Sean source snapshot is not a WordPress production backup.
2. Create a **fresh** code/deployment/configuration/DNS checkpoint immediately before that cutover. Record the current queue identity, worker targets and successful receipt/photo state without exporting credentials.
3. Review the unchanged [production preflight](../../apps/bikebuyer-uk/scripts/production-preflight.mjs), [store identity contract](../../apps/bikebuyer-uk/src/integrations/dealeros/store-configuration.ts), [signed-worker authentication](../../apps/bikebuyer-uk/src/integrations/dealeros/worker-authentication.ts) and [photo-origin validation](../../apps/bikebuyer-uk/src/integrations/dealeros/photo-delivery.ts). Confirm the proposed public-origin transition satisfies these existing contracts. Do not weaken checks, change the database identity, or redirect APIs to obtain a passing result.
4. After approval, attach/verify the intended website domains and HTTPS. Preserve email MX, SPF, DKIM, DMARC and other unrelated DNS records. Change only the approved website records; review any Search Console verification record separately.
5. In one coherent production configuration change, set `BBUK_PUBLIC_ORIGIN`, `BBUK_LEADS_ORIGIN` and `BBUK_VRM_ORIGIN` to `https://www.bikebuyeruk.co.uk`, without a trailing slash. Keep `BBUK_DEPLOYMENT_ORIGIN=https://bikebuyer-uk-production.vercel.app`, the database identity, API credentials and all signed scheduler URLs unchanged. Keep that permanent Vercel alias attached.
6. Set `BBUK_PUBLIC_INDEXABLE=true` only as part of the approved release, run the existing preflight, and redeploy. The code's canonical-host redirects activate only with production + the exact WWW public origin + indexing enabled. Public GET/HEAD HTML redirects preserve path/query; API calls and ordinary static assets remain on their original hosts. Vercel responses remain noindex.
7. Verify the canonical WWW host, alternate-host redirects, HTTPS, all 71 historical rules, robots, per-route indexing, sitemap eligibility, pagination and JSON-LD. Verify the permanent Vercel API paths serve directly without redirects and signed worker acknowledgements still validate.
8. With the approved real-domain acceptance test, verify registration lookup, draft save/retry and one enquiry with photos arriving in DealerOS. Check the automatic retry/cleanup workers. Do not replay the old CMS queue, enable external alerts or enable customer email as part of this cutover.
9. Using authorized Search Console access, inspect representative commercial, purchase, taxonomy, redirected and paginated URLs and submit/review the canonical `/sitemap.xml` entrypoint. Compare indexing, errors, landing pages and search performance against the pre-cutover baseline. Observe measurement data rather than promising rankings.
10. Record the final deployment, configuration and acceptance evidence, with the approved rollback procedure and owner, before closing the migration.

## Search Console and analytics access still required

This code audit does not establish account access or ownership. Obtain authorized access to the existing Search Console property for the public domain, its verification records, submitted sitemaps, indexing reports, URL inspection and performance history. Permissions must cover whichever inspection/submission actions the owner approves; no account, ownership or DNS verification action has been performed here.

If analytics is used, obtain authorized access to the relevant property and its existing measurement/consent configuration. Preserve a baseline of organic landing pages, enquiry conversions and referral attribution before the future cutover. No analytics tags, tracking account, consent settings or CSP allowances were installed or altered by Phase 1.

## Rollback checkpoint

- Tag: `codex/bikebuyer-seo-phase1-rollback-20261204`.
- Verified baseline commit: `865994bbd811f48a077dc3d67715a32d2e45f711` (`865994bb`).
- Recorded pre-Phase-1 deployment: `dpl_52bP965AfUzu5eqK1BQp2D6RX8MS`.

The annotated tag records that deployment and that the existing public domain was unchanged. This is a **pre-cutover checkpoint only**. It is not a complete rollback plan for a later custom-domain/index-enabled environment. Create and validate a fresh checkpoint before the future cutover; a post-cutover rollback must account for its then-current DNS, origin bindings, deployment and integration state rather than blindly promoting this older deployment.

## Verification at this handoff

| Check | Recorded result |
| --- | --- |
| Focused route-policy + archive-integrity suite | **14 passed** (`node --test tests/seo-route-policy.test.mjs tests/archive-integrity.test.mjs`), including source page-one canonical precedence |
| Lint and TypeScript | **Passed** after the final source and browser-test corrections |
| Full unit suite | **133 passed**, final frozen source (`npm test`) |
| Read-only HTTP crawl | **746 hosted checks passed on the final release**, audit finished `2026-12-04T14:33:04.972Z`: 604 source HTTP 200, 13 source HTTP 301, 65 pagination URLs, 71 reviewed redirects; no invalid metadata, broken internal links or served-source orphans |
| Existing public taxonomy robots | **304/304 HTTP 200 and noindex**, read-only |
| Historical pagination evidence | **22 direct HTTP 200 + two canonical HTTP 301**; all 24 final HTTP 200; next out-of-bounds pages HTTP 404 |
| Original source preservation | 617 records / 199 purchases retained; original snapshot hash remains pinned |
| Local visual regression and human comparison | **Passed at 1440×900, 1280×800, 768×1024 and 390×844**; enquiry/photo/receipt, contact, archive, font, metadata and regional states checked. One redirect test harness issue was corrected and rerun successfully; the optional HTTP sweep is covered by the full audit. |
| Final source/build verification | **Passed**: 331 pinned files, 617 records, 17 approved exceptions, no failures; optimized production build and TypeScript passed |
| Hosted visual and behavior checks | **Passed**: 16 states / 20 screenshots at all four viewports, eight axe scans, no console/network errors; canonical/robots/page-two schema/image decoding checks passed. Existing synthetic delivered receipt returned HTTP 200 without a new enquiry. |
| Verified application deployment | `dpl_C188vNMHrCsCjA6rMWcA3A4kJPT3`, code commit `a073fa85c8ee21ae758b4455b4751c220515c2e3`, READY and assigned to the review alias; subsequent documentation-only release identity is recorded in the private final verification artifact |
| Domain/DNS/billing/environment/GSC/analytics cutover | **Not executed** |

No public-domain cutover was performed. The report distinguishes hosted acceptance from the future custom-domain acceptance and records the remaining Search Console, measurement, backup and release prerequisites.
