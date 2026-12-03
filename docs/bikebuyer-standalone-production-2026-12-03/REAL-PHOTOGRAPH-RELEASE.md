# Owner-selected real photographs

The owner approved six actual stock photographs after rejecting generated motorcycle drafts for incorrect vehicle details. The approved photographs replace repeated editorial imagery on the independent BikeBuyer UK site, while the 199 actual purchase photographs and their location pages remain unchanged. Exact sources, licence links, camera provenance and the private van restriction are recorded in `SELECTED-PHOTOGRAPH-LICENCES.md`; the runtime registry records source and optimized file hashes.

Five wide photographs rotate in the existing homepage hero every nine seconds. The portrait Yamaha photograph appears in editorial content rather than being heavily cropped into the hero. The six approved assets also populate the seven homepage process, guide and company image slots and 75 eligible guide, FAQ, location and company pages. Captions identify stock photographs without claiming they document our purchases, staff, premises or collections. Metadata and structured primary images match the displayed photograph.

Hero rotation waits for a usable image and pauses for form or keyboard focus, hover, reduced motion, an offscreen hero or a hidden tab. Manual and pause/play controls have 44-pixel targets. A failed incoming image retains the previous image; complete image failure has a retry action. Photograph changes do not remount or submit the valuation form. The existing purchase carousel, reviews, form fields, storage/delivery integrations, contact destinations and surrounding layout remain in place.

## Verification before publication

- `npm run typecheck` and `npm run lint`: passed; the subsequently updated optional comparison test also passed targeted ESLint.
- `npm run verify:source`: passed, 331 preserved source entries and 617 routes. Original hashes and earlier exception history remain recorded; three explicit presentation exceptions describe this approved change.
- `npm test`: 99 passed, including full six-image decoding, source/file provenance, all 75 assignments, 199 unchanged purchase photo hashes, raw source JSON, metadata and the existing backend integration checks.
- `npm run test:visual -- tests/editorial-photos.e2e.ts`: 12 passed. All five hero images, form continuity, seven representative article/listing routes, captions, metadata, image recovery, autoplay cancellation and accessibility were checked.
- `npm run test:visual -- tests/frontend.e2e.ts tests/contact.e2e.ts tests/purchase-carousel.e2e.ts`: 58 passed, one optional full 617-route HTTP sweep skipped. This includes all enquiry stages, simulated photo failure/retry and receipt, contact actions/clearance, menus/dialogs, WCAG checks, original purchase cards and all 199 carousel items.
- Human screenshot review covered homepage/hero states and article/listing examples at 1440 × 900, 1280 × 800, 768 × 1024 and 390 × 844: framing, captions, alignment, wrapping, overflow, navigation and controls. No unexpected browser errors or failed photo requests occurred in the normal photo checks. Failures in the recovery tests were deliberately simulated.
- `npm run build`: passed after the local development server was stopped.

Affected rendered examples: `/`, `/faqs/payment-and-collection/`, `/faqs/preparing-your-bike/`, `/faqs/valuations-and-pricing/`, `/best-instant-free-motorbike-valuation-online/`, `/sell-my-bike-in-brighton/`, `/about-us/` and `/blog/`. Regression captures also cover `/get-a-valuation/` stages, the BMW manufacturer/purchase pages, FAQ hub, contact, privacy, terms and 404.

The approved source screenshot references were not replaced. The optional exact source-template comparison excludes deliberately changed editorial photographs, captions and new article image figures on both comparison inputs; the dedicated photograph tests capture those regions unmasked. This release did not run the optional comparison against a separate original-source server or the optional 617-route HTTP sweep. Backend code is unchanged; existing simulated integration tests were rerun and no new customer enquiry is needed for this photographic change.

## Publication boundary

Only `codex/bikebuyer-production` and the independent `apps/bikebuyer-uk` app are included. Git publishing targets `https://bikebuyer-uk-production.vercel.app/`. The existing public website, custom domain, DNS and billing are outside this change. The separate Vercel address remains noindex until the later domain cutover.

The grey Moving Motorcycles van photograph is not in the application, asset registry, Git repository or deployment. The owner confirmed no permission. A separately labelled private layout screenshot was created outside the repository using a browser-only image substitution, without writing to the application or sending requests to the photographer/company. Permission or a suitable licensed replacement is still required before adding a loading photograph publicly.
