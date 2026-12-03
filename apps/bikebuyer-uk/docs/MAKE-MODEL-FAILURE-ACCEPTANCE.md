# Matching dropdowns and technical-contact acceptance

Owner-authorized changes, 3 December 2026. Original source commit: `701d1b43a29303c0daec253ad902275f858be91e`. Original SHA256 values remain unchanged in the integrity manifest; the pre-change manifest backup is outside Git under `bikebuyer-audit-20261203/make-model`.

| Inherited file | Original SHA256 | Approved current SHA256 |
| --- | --- | --- |
| `src/components/bike-buyer/HomepageValuation.tsx` | `181cb102157d01a7bf02de75bc8ae17b2b8846aa6350c734115d2ca56e29daa9` | `b76d2fec7fff6e3049a0f6e7d8707a6190c1036f2be85af1ff33dbea5af90d26` |
| `src/components/bike-buyer/homepage-template.module.css` | `3d8beba3ab446b167e20b393ffc452c38c77c06d66629b04dfc80368eb3aef9e` | `4b69bb112b439e7f7d955ba469308cdcefb7652959426b21d73451b5c2f56ae0` |
| `src/components/valuation/PhotoUploader.tsx` | `c2f3220135fb07e8e2ac6d51e0cbbf05bb338f9a9ba6897c812730fa32da4ac5` | `bffba88e8d230080ea0f722a7dbfe383748bbfe6843c3e44fd07fc364929cec2` |
| `src/components/valuation/ValuationJourney.tsx` | `e96a42051d1b4b25614c52f4ae81483aef9e3b9ed3dbf9b2e1a413c0f3c87a90` | `02418dc3e2b2e151c225c176b04a6a849f9887a8f10b1e96a1cf6573fb17ae97` |
| `src/components/valuation/valuation.module.css` | `6817398bd863241650d1fa1d5c02a7a0fa5f729bd1554e8653cc788069ef0981` | `1df8ea9bd549dbef2ebdcb4dbd0096e64645bead0266b81a4719853c5c3bf0dd` |

The exception covers native dependent make/model selects in both homepage manual entry panels and the full valuation journey, full selected-model labels, scoped legacy/VRM review, and customer-facing technical failure help. It preserves the original CMS/repository, static pages/assets, endpoint authentication, delivery queue and frozen retry identity. New shared frontend components and test helpers are independent additions.

Normal choices come only from the supplied local registry. A new explicit make change atomically clears the previous model. In-flight model responses are scoped/cancelled so an old make cannot overwrite a new list. Existing saved or verified vehicle details absent from the registry are labelled and require an explicit review checkbox before progression; no new arbitrary free-text entry was added. Royal Alloy GP125 and Royal Enfield Interceptor650 were verified separately.

Technical help has call/WhatsApp/email links using existing public business contact details. It does not auto-contact, append enquiry data to URLs, navigate away, clear answers/photos, or create a replacement enquiry. Unknown receipt help survives reload; retry resends the exact frozen ID/payload. Field validation and invalid files do not show a technical panic state. Healthy queued receipts remain neutral.

Validation commands: `npm test` (63passed); `npm run test:visual` (52passed,1optional route-sweep skipped); focused footer selector, new-enquiry statusreset and same-legacy-pair reviewreset checks (3passed); `npm run typecheck`; `npm run lint`; `npm run verify:source`. Source verification:331entries,617routes,6recorded exceptions,no unexpected mismatch.

Affected routes/states visually inspected: `/` hero manual panel and `/get-a-valuation/` selected dropdowns at1440×900,1280×800,768×1024,390×844; `/` footer manual panel at1440×900 and390×844; photo-technical-help atallfour widths. Regression covers normal home, allfour form stages, validation/Back/drafts, lookup prefill/case, late response races, catalogue pending/error/empty/retry, source pages, legal/contact/404, receipt retry and floating contact clearance. Axe on relevant new fields/panels found no WCAG2/2.1A/AA violations. Physical camera/iOS/Android checks and a live paid VRM lookup were not part of these local checks.

Evidence: ignored app `test-results` plus workspace `bikebuyer-audit-20261203/make-model/footer` and `bikebuyer-audit-20261203/trouble-status-reset`.

Hosted acceptance passed on the permanent production address after deployment
`dpl_BtaRdBgNrQPcAzyWgvztjU1g9NjG` from runtime commit
`b35f49e5073334daf016b697d3339c9aee8f3815`. Actual catalogue requests confirmed
98 makes, 171 Yamaha models, 15 Royal Alloy models and 24 Royal Enfield models,
with no Royal cross-over. The first enquiry request was deliberately answered
with HTTP 503 inside the test browser before reaching the backend. All four
viewport checks confirmed the help links, retained answers/photos and unchanged
page. One explicit retry sent the identical frozen payload and capabilities to
the real backend once. **BBUK-100003** delivered automatically within 11 seconds.
DealerOS lead **1751** contains Yamaha/FJR1300, one matching lead, a completed
two-photo batch and two private Storage objects. Both downloaded JPEG hashes
and sizes match staging. No manual worker, live paid VRM lookup, phone call or
message was performed. Axe found zero violations on the four hosted failure
states; no unexpected browser/network errors were observed. Private payloads,
tokens and detailed screenshots remain outside Git in
`bikebuyer-audit-20261203/hosted-catalogue-failure`.

A final narrow clear/new-enquiry regression verified that confirming an unlisted saved pair, choosing Start again, and looking up the same pair requires a fresh unchecked review. The clear handler resets only that review state; Back navigation keeps the current confirmation. Targeted browser check passed in2.2seconds; no unrelated UI changes.
