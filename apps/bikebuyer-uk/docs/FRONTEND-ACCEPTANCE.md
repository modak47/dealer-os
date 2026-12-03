# Independent BikeBuyer frontend acceptance

3 December 2026. Source baseline: `701d1b43a29303c0daec253ad902275f858be91e`. Original CMS/repository content is not a runtime dependency or a publication target of this app.

The initial copied homepage/detail templates, four-stage enquiry, draft recovery, photo controls, typography, CSS, source JSON and assets retained the confirmed preview design. Subsequent owner-requested make/model selectors, technical contact help and floating contact controls are intentional changes, recorded below and in MAKE-MODEL-FAILURE-ACCEPTANCE.md. Routes mount at `/`; 617 original source routes and 30 aliases remain available. The static source adapter selects the designed homepage and original detail snapshots, with the same complete brand registry used by the preview. No CMS shell, sign-in, reviewer workflow or public-reader binding is required.

One explicitly authorized nonvisual accessibility exception removes the homepage review badge's overriding `aria-label`, allowing its unchanged visible rating/link text to provide the accessible name. The integrity manifest retains the original SHA256 and records the approved replacement SHA256/reason. The baseline unit test reconstructs the original attribute and verifies every remaining byte against the original hash. Metadata/origin and root-routing adapters are intentional independent-app changes; source JSON remains unchanged. The later explicitly requested selector styles and failure controls are recorded exceptions.

## Original-copy rendered checks (before the subsequent requested changes)

Local Chrome compared the preserved RC preview route against the standalone route at 1440×900, 1280×800, 768×1024 and 390×844. Home and all four enquiry stages were compared at every viewport. Manufacturer, location, purchase, FAQ, privacy, terms, contact and 404 states were also checked at 390×844. The latest 28 comparison pairs have identical dimensions and zero differing pixels. Human screenshot inspection covered header/navigation, hero/form, cards, images, footer and mobile photo layout; no material overlap, clipping or horizontal overflow was found.

Synthetic browser checks exercised registration handoff and explicit prefill, required-field validation, back navigation with retained answers, photo failure/retry/thumbnail, accepted receipt, root aliases, genuine 404, blocked robots and empty sitemap. Every original source route returned HTTP 200 after following its existing aliases (617/617). Axe found zero WCAG 2/2.1 A/AA violations on the copied homepage and initial enquiry after the approved label fix.

The comparison harness uses a fresh browser per source/copy pair. A previous shared-browser mobile responsive-image raster mismatch disappeared with that isolation; source assets and layout did not change. Earlier raw artifacts remain available. React development Strict Mode repeats/cancels the preserved automatic lookup effect, so local behavior acceptance exercises the explicit lookup control. Production lookup still requires hosted acceptance.

Evidence is in the writable workspace folders `standalone-visual`, `standalone-visual-fresh-browser` and `standalone-visual-final`, with the latest-pair inventory in `standalone-visual-summary.json`. Tests use synthetic API responses and do not establish live DealerOS delivery. Approved static references were not overwritten; live RC captures are explicitly generated comparison inputs.

## Original-copy automated verification

- `npm test`: 55 passed.
- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm run build`: passed with Node 24.16.0 and Next.js 16.4.6.
- `npm run verify:source`: 331 checked source/assets entries, 617 routes, one recorded accessibility exception, no unexpected differences.
- `npm run preflight:production`: strict independent configuration check, covered by tests; requires the dedicated DealerOS store, matching origins, automatic delivery, verified CA, approved 30-day retention and 200 MiB photo bound. It checks configuration only and prints no secret values.

The separate Vercel address remains noindex with an empty sitemap. Future authorized domain cutover requires updating origin bindings and the global indexing choice, redeploying, then checking DNS/HTTPS redirects. When indexing is enabled on the intended custom domain, the independent registry admits 616 actual source pages, excluding the enquiry, unknown routes and the excluded test record. CMS draft SEO flags do not block that future change. Alerts and customer confirmation email remain off.

## Owner-requested matching dropdowns and technical help

The owner subsequently requested native dependent make/model dropdowns from the supplied catalogue, with Royal Alloy and Royal Enfield kept separate, and inline WhatsApp/call/email help for technical failures. Both homepage manual panels and the four-stage enquiry use the shared selector. Changing make immediately clears model; delayed responses are keyed to the selected make. Existing draft/verified-lookup values remain visible and require explicit review when absent from the list; this is legacy recovery, not a free-text option for new entries.

The technical panel distinguishes unknown receipt, known saved delivery, photo, catalogue and draft failures. Normal required/file validation keeps its usual field guidance; healthy pending receipts stay neutral. A frozen enquiry survives reload and retries with identical payload/identity, and clearing for a new enquiry resets previous technical failure state. No automatic contact, redirect, email or external failure alert is enabled.

Final local checks: 63 unit tests passed; 52 browser checks passed in the full run with the optional 617-route sweep skipped, plus three focused additions passed (55 unique passing browser checks in total). Typecheck, lint and source verification passed; source verification retains 331 pinned entries/617 routes and six explicit inherited-file exceptions including the earlier nonvisual label correction. Hero/manual and journey selectors were visually checked at1440×900,1280×800,768×1024,390×844; the footer manual panel at1440×900 and390×844; technical photo help atallfour widths. Native select truncation is accompanied by a complete wrapping selected-model label. Existing normal homepage, all enquiry stages, legal/contact/content/404 and floating contact behavior were regression checked. Build and hosted acceptance are separate release checks.

The original source hashes and approved original-copy references were retained. The comparison helper omits direct RC pixel equality for the intentionally changed first enquiry stage; it does not update an approved reference to hide the new selectors. The new explicit browser tests capture and exercise those requested states. Source-JSON/asset snapshots remain byte pinned.
