# Homepage bought-bike rotation

Owner requested 3 December 2026: rotate the homepage purchase cards through all previously bought bikes. This change affects only the separate BikeBuyer application; the existing public WordPress site, DNS, billing and Sean's CMS/source archive stay unchanged.

## Result

The homepage now uses all 199 real purchase pages, with original photographs and explicit bike/location facts. The initial featured BMW, Ducati and Honda keep their approved ordering, photographs, captions and manufacturer/location destinations. Source JSON, images and the four original curated archive records remain unchanged.

Three cards appear above 700px and one appears on phones. Every eight seconds the next group appears, wrapping through the complete archive. Previous/next controls and a Play/Pause button allow manual browsing. Rotation waits until the carousel is visible, pauses while hovered or the page is hidden, and stops on keyboard focus until explicitly restarted. Reduced-motion visitors start with rotation stopped. Only the visible photographs mount.

Every card links to its original purchase page. All 199 location destinations are confirmed from explicit source headings/relations, including Pagham and apostrophe variants of Bishop's Waltham. Dedicated manufacturer links exist for 184 purchases; the other 15 omit that optional button instead of inventing a destination. Normal brand, publication and available-route link checks still apply on the server.

Canonical homepage card styles and the existing heading, archive link and valuation CTA are reused. The source-integrity manifest retains the original HomepageTemplate hash and previous approved accessibility exception, and records this explicitly requested carousel as the current exception. Approved source screenshots are not overwritten. The optional original-template pixel comparison excludes the deliberately changed purchase section on both versions; dedicated carousel tests capture the actual section unmasked.

## Verification

- `npm test`: 87 unit/integration checks passed, including five new checks covering every purchase/photo file, the initial featured frame, real location/make references, missing destinations, immutability and deduplication.
- `npm run typecheck` and `npm run lint`: passed.
- `npm run verify:source`: passed, retaining 331 source entries and all 617 original routes with 15 documented exceptions.
- `npm run test:visual -- tests/purchase-carousel.e2e.ts tests/frontend.e2e.ts tests/contact.e2e.ts`: 54 passed; one optional full-route inventory check skipped. The prior complete hosted crawl is recorded in the existing audit report.
- The longest-title audit found small height changes. Body space was adjusted to fit the tallest real card at each breakpoint. A final focused run of the same suites using the purchase/homepage/floating-contact filters passed 22 checks, including four new complete-archive height checks. Every one of the 199 cards was checked for clipping and a steady section height at each required viewport.
- Playwright and human screenshot review covered `/`, initial/advanced purchase cards, the archive link, surrounding valuation CTA and navigation at 1440x900, 1280x800, 768x1024 and 390x844. New carousel accessibility checks reported no violations, JavaScript/console errors, failed responses or horizontal overflow. The browser walked all 199 purchase destinations and tested wrapping, keyboard control, focus/hover pauses, reduced motion and timed visibility.
- Existing browser regressions covered all four enquiry stages at those viewports, photo failure/retry/receipt, native contact destinations, floating-control clearance, legal pages, aliases and 404 behavior. These form checks use synthetic local APIs, without creating another production enquiry or sending a contact message.

`npm run build` passed after the local development server was stopped. Release uses the existing native Git publishing connection on `codex/bikebuyer-production`; hosted verification must confirm the matching commit and automatic domain assignment, real carousel/browser behavior and unchanged project/billing boundaries. It reuses the existing delivered test receipt; a new real-domain enquiry/photo/registration lookup belongs to the later domain cutover described in [DOMAIN-READINESS.md](DOMAIN-READINESS.md).
