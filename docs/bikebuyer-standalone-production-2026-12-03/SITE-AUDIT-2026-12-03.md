# BikeBuyer website audit and contact controls

3 December 2026. Site: <https://bikebuyer-uk-production.vercel.app/>.

Follow-up: the owner subsequently authorized these corrections. See
[audit remediation](AUDIT-REMEDIATION.md) for the current implementation,
verification and outstanding commercial-hosting decision. The findings below
remain the historical audit, rather than the latest release status.

The enquiry and photo delivery path works. The website needs the content and
archive corrections below before the existing public domain is switched over.
These content findings remain unchanged for the owner's review. Follow-up owner
requests add floating WhatsApp/phone controls, linked make/model dropdowns using
the supplied catalogue, and customer contact help for technical form failures.
Those additions are separate from the initial audit results below. The existing
public website, its DNS, Sean's CMS and the DealerOS
production application were not changed.

## Corrections to make

| Priority | Finding | Required correction |
| --- | --- | --- |
| Before domain cutover | [Company information](https://bikebuyer-uk-production.vercel.app/about-us/company-information/) appears to attribute the finance principal's FCA number/status to Sell Your Motorbike Ltd. Its full registered-office address and registration jurisdiction are also missing. | Confirm current entity/status/wording against the FCA record and complete business disclosures from the current Companies House record. Published first-party websites disagree; this audit is not a final regulatory determination. |
| Before domain cutover | [Privacy policy](https://bikebuyer-uk-production.vercel.app/privacy-policy/) retains a 2024 date, generator references, account/login/cookie features absent from this app, and an instruction to review backend details before activation. | Replace the unfinished generic wording with an accurate policy for the current enquiry, draft and photo processing. Customer confirmation email remains off. |
| Content | All 199 purchase pages contain related-content headings without their promised lists/cards: 936 unfilled sections. [BMW Brighton example](https://bikebuyer-uk-production.vercel.app/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/). | Populate the real related purchases, or remove headings that have no content. Valid FAQ heading transitions were excluded from this count. |
| Archive | [Honda](https://bikebuyer-uk-production.vercel.app/bike-model/honda/), [Yamaha](https://bikebuyer-uk-production.vercel.app/bike-model/yamaha/) and [Triumph](https://bikebuyer-uk-production.vercel.app/bike-model/triumph/) each stop at ten cards without a next page, despite 60, 40 and 12 corresponding existing detail pages. | Reconstruct complete memberships and paginate them. The 82 omitted memberships are existing bikes, not missing detail pages; all 199 detail pages remain in the main archive. |
| Navigation | Ten intended article links render as plain text because stored paths omit the trailing slash. [BMW Scooters reference](https://bikebuyer-uk-production.vercel.app/sell-your-bmw-motorcycle/). | Normalize legitimate internal destinations before the existing brand/available-route checks. This issue is invisible to ordinary broken-anchor checks because no anchor is emitted. |
| Copy | Three articles promise instant valuations/offers although the form requests a personal review. Eight metadata descriptions retain an unverified 22-year experience claim removed from the article bodies. Two pages describe collection more broadly than the mainland service. | Align body text and search/social metadata with the approved actual service. See the detailed content audit for exact URLs and source lines. |
| Error page | The 404 header's valuation button has identical foreground/background colours (`rgb(8,9,8)`), although its destination works. | Restore the missing brand context on the 404 wrapper and verify the button's contrast. This is an existing template issue, unchanged by the contact controls. |

## Verified results

- All 617 source pages were inspected. A live Chromium crawl rendered 673 URLs
  including linked pagination: no failed pages, broken internal fragments,
  horizontal page overflow at the crawl viewport or JavaScript page errors.
- All 413 unique rendered onsite image URLs loaded and decoded successfully.
- No lorem ipsum, dummy/example/test records or empty link destinations were
  found. This does not excuse the unfinished policy or unfilled related-content
  sections listed above.
- A new real synthetic enquiry, **BBUK-100002**, was submitted once and reached
  delivered status within 11 seconds without a manual worker or API mocks.
  DealerOS lead **1750** is the only matching lead, with consent saved, two
  uploaded photos, one completed transfer and two private Storage objects.
  Both downloaded JPEGs matched their normalized staging bytes by SHA256/size.
- Required/year/contact/consent validation, keyboard Continue/Back, zero mileage,
  manual make/model entry, real draft save/reload, rejected SVG, interrupted
  photo upload and successful offline recovery were exercised.
- All four form stages were rendered at 1440x900, 1280x800, 768x1024 and
  390x844. Axe reported no violations on the exercised form states.
- `npm test`: 55 passed. `npm run lint` and `npm run build` passed; build includes
  TypeScript checking. `npm run verify:source` verified the 331 original source
  entries and 617-route inventory.

## Floating contact addition

One shared pair of shortcuts follows the SmartFobs design: WhatsApp above phone
at the lower right, accessible names, keyboard focus labels, safe external-tab
handling and the existing BikeBuyer **07984 763470** contact data. Bootstrap SVG
licensing is retained. No message or telephone call was placed by testing.

The widget clears the mobile valuation action, hides for focused mobile fields,
menus/dialogs and any form occupying its rail, and returns once scrolling moves
the form clear. Footer clearance keeps all links clickable at desktop, tablet
and phone sizes. The original homepage/detail templates and source JSON remain
unchanged. Only the independent root layout, new contact component/CSS, licence
and visual test adapters were changed.

All seven representative route types (home, valuation, archive, purchase,
privacy, contact and 404) were checked in the four standard viewports. Five
targeted contact tests passed after correcting a test expectation for intentional
form-overlap hiding. Sixteen existing form-stage checks and the existing
home/form accessibility check also passed against the final widget. A broader
run passed 36 checks with one source-inventory fixture skipped; the actual live
crawl independently covered the complete inventory. Fresh final screenshots
were visually reviewed for tablet fields and desktop/tablet/mobile footer links.
Original-template comparison tests explicitly mask only the owner-requested
overlay and its additional footer clearance; their original references were
not changed to absorb unrelated design differences.

## Boundaries and next decisions

The subsequent catalogue/failure-help release uses 98 makes and 1,768 model
pairs from the owner's 1,776-row attachment. It records 161 reviewed prefix
repairs, seven ambiguous rows excluded for review and one recovered duplicate.
Royal Alloy and Royal Enfield are distinct makes; GP 125 and Interceptor 650
were explicitly tested for isolation. Fresh make changes clear the old model;
old saved or registration-lookup values remain reviewable without discarding
answers. New arbitrary free-text make/model entry is not offered.

Customer-facing submission, saved-delivery, photo, catalogue and draft failures
have WhatsApp, call and email actions alongside retry. Unknown receipts retain
their frozen submission identity through reload and retry; healthy pending
receipts and ordinary validation do not display a technical failure. No external
alerts, new database access or automatic messages are enabled. The contact rail
also clears the complete valuation section at tablet width, including autosave
and recovery text. Final local verification passed 63 unit tests, 55 distinct
browser checks, build/TypeScript, lint and source verification. See
`apps/bikebuyer-uk/docs/MAKE-MODEL-FAILURE-ACCEPTANCE.md` for exact checked states
and the original hashes retained for the five newly authorized UI exceptions.

The follow-up production test also passed: a browser-only simulated HTTP 503
displayed help without sending the initial request to the server, then one
identical retry created **BBUK-100003 / DealerOS lead 1751**, Yamaha FJR1300.
Delivery completed automatically within 11 seconds, with two private photos
verified by byte count and SHA256 and exactly one matching lead. This release
is current on the permanent Vercel address; the content corrections in the
table above remain open.

- The separate production address intentionally remains noindex until domain
  cutover. Origin settings, indexing, domain/HTTPS and DNS need coordinated
  changes then; no indexing setting was changed during this audit.
- The public purchase archive remains a frozen source snapshot. New private
  DealerOS enquiries do not automatically become public purchased-bike pages.
  That publishing workflow is a separate feature.
- At the initial audit, catalogue suggestions were unavailable and manual text
  entry worked. The owner's subsequent catalogue supplies the new linked
  dropdowns; the former catalogue limitation is superseded by that feature.
  Registration lookup readiness was checked, but a live paid provider lookup
  was not performed during this audit.
- Customer confirmation email and failure alerts remain disabled as requested.
  Staging and receiver photo allowances remain 200 MiB each; retained-volume
  requirements should be sized before the domain cutover.
- The TermsFeed cookie article and its fragment work. Its privacy-generator link
  returned 403 access-blocked, rather than a proven missing page. Google review
  profile links were not mass-crawled and no WhatsApp chat was activated.
- Responsive desktop Chrome testing does not establish physical iOS/Android
  camera/HEIC behaviour or a complete screen-reader audit. Those were not claimed.

Detailed content findings, exact source lines, crawl inventories, network/image
results, screenshots and private form evidence are retained in the local
`bikebuyer-audit-20261203` operations folder outside Git. Credentials, submitted
payloads and photo/receipt capabilities are excluded from this repository.
