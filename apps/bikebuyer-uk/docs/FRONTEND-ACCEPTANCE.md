# Independent BikeBuyer frontend acceptance

3 December 2026. Source baseline: `701d1b43a29303c0daec253ad902275f858be91e`. Original CMS/repository content is not a runtime dependency or a publication target of this app.

The copied homepage/detail templates, four-stage enquiry, draft recovery, photo controls, typography, CSS, source JSON and assets retain the confirmed preview design. Routes mount at `/`; 617 original source routes and 30 aliases remain available. The static source adapter selects the designed homepage and original detail snapshots, with the same complete brand registry used by the preview. No CMS shell, sign-in, reviewer workflow or public-reader binding is required.

One explicitly authorized nonvisual accessibility exception removes the homepage review badge's overriding `aria-label`, allowing its unchanged visible rating/link text to provide the accessible name. The integrity manifest retains the original SHA256 and records the approved replacement SHA256/reason. The baseline unit test reconstructs the original attribute and verifies every remaining byte against the original hash. Metadata/origin and root-routing adapters are intentional independent-app changes; source JSON and visible CSS remain unchanged.

## Rendered checks

Local Chrome compared the preserved RC preview route against the standalone route at 1440×900, 1280×800, 768×1024 and 390×844. Home and all four enquiry stages were compared at every viewport. Manufacturer, location, purchase, FAQ, privacy, terms, contact and 404 states were also checked at 390×844. The latest 28 comparison pairs have identical dimensions and zero differing pixels. Human screenshot inspection covered header/navigation, hero/form, cards, images, footer and mobile photo layout; no material overlap, clipping or horizontal overflow was found.

Synthetic browser checks exercised registration handoff and explicit prefill, required-field validation, back navigation with retained answers, photo failure/retry/thumbnail, accepted receipt, root aliases, genuine 404, blocked robots and empty sitemap. Every original source route returned HTTP 200 after following its existing aliases (617/617). Axe found zero WCAG 2/2.1 A/AA violations on the copied homepage and initial enquiry after the approved label fix.

The comparison harness uses a fresh browser per source/copy pair. A previous shared-browser mobile responsive-image raster mismatch disappeared with that isolation; source assets and layout did not change. Earlier raw artifacts remain available. React development Strict Mode repeats/cancels the preserved automatic lookup effect, so local behavior acceptance exercises the explicit lookup control. Production lookup still requires hosted acceptance.

Evidence is in the writable workspace folders `standalone-visual`, `standalone-visual-fresh-browser` and `standalone-visual-final`, with the latest-pair inventory in `standalone-visual-summary.json`. Tests use synthetic API responses and do not establish live DealerOS delivery. Approved static references were not overwritten; live RC captures are explicitly generated comparison inputs.

## Automated verification

- `npm test`: 55 passed.
- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm run build`: passed with Node 24.16.0 and Next.js 16.4.6.
- `npm run verify:source`: 331 checked source/assets entries, 617 routes, one recorded accessibility exception, no unexpected differences.
- `npm run preflight:production`: strict independent configuration check, covered by tests; requires the dedicated DealerOS store, matching origins, automatic delivery, verified CA, approved 30-day retention and 200 MiB photo bound. It checks configuration only and prints no secret values.

The separate Vercel address remains noindex with an empty sitemap. Future authorized domain cutover requires updating origin bindings and the global indexing choice, redeploying, then checking DNS/HTTPS redirects. When indexing is enabled on the intended custom domain, the independent registry admits 616 actual source pages, excluding the enquiry, unknown routes and the excluded test record. CMS draft SEO flags do not block that future change. Alerts and customer confirmation email remain off.
