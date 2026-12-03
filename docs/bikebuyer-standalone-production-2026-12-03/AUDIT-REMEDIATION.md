# BikeBuyer audit corrections

3 December 2026. This follows the initial site audit and the owner's instruction
to address its findings, including clearly clickable phone, WhatsApp and email.
The status below supersedes the initial audit's outstanding content list.
See [published release verification](AUDIT-RELEASE-VERIFICATION.md) for the final
deployment, hosted checks and unchanged production boundaries.

## Changes

- Company information now identifies Sell Your Motorbike Ltd, company 15370058,
  registered in England and Wales, with registered office 72 Brentwood Road,
  Brighton, England, BN1 7ES. The unsupported FCA status/number was removed;
  no alternative regulated status is asserted. A shared footer link makes the
  company page discoverable.
- The privacy notice now describes the actual enquiry, optional photos, draft
  recovery, browser storage, human review, recipients, international processing,
  lawful bases, retention criteria and rights. Generic accounts/login, generator
  attribution, a stale date and internal activation notes were removed.
  Draft expiry, temporary website copies and the main DealerOS records are
  distinguished. A new notice identifier applies to new submissions; all three
  earlier identifiers remain accepted for immutable saved retries.
- Exactly 936 empty headings are omitted from purchase articles. Populated
  content, purchase facts and genuine nested heading structures are preserved.
- Honda, Yamaha and Triumph archives now expose all 60, 40 and 12 existing
  purchases respectively, with pagination. Expansion requires independent title
  and explicit manufacturer-link evidence. Model/place relationships are not
  inferred from similar words or guessed geography. Main archive: 199 bikes.
- Ten intended internal article destinations now resolve after canonical path
  normalization; brand, publication and available-route guards still apply.
  Invalid or out-of-range archive page queries return 404.
- A mapped whitespace-aware matcher restores another 924 article links across
  230 pages, retaining every original displayed character and the existing
  destination guards. Non-breaking spaces and different whitespace runs in
  imported link labels no longer silently turn valid destinations into text.
  The 241 remaining old labels are absent from the approved replacement copy;
  no matching current label or whitespace mismatch is left unresolved.
- Exact reviewed content corrections cover 144 article-block occurrences and
  14 search/social descriptions across 53 pages, including hidden manufacturer
  template copy. They remove unsupported instant offers, specific business
  duration, cash/collection/age-limit claims and conflicting review statistics.
  Other sellers' historical facts and general private-sale guidance are retained.
- The 404 button has the missing brand context and readable contrast.
- Shared phone, WhatsApp and email links are underlined, keyboard accessible and
  have at least 44px tap targets, including mobile. WhatsApp opens separately.
  Testing prevents native dialler/mail/chat activation. The floating shortcut
  also clears article links/buttons, complete forms, recovery copy, mobile
  navigation/dialogs and the fixed valuation action.

## Source preservation and boundaries

Sean's 617 original page snapshots, original asset inventory and source hashes
remain unchanged. Presentation overlays apply current editorial corrections;
approved component exceptions retain their original hashes and reasons.
The original RC701d1b4 archive and the original CMS repository remain available.

Only the independent BikeBuyer application is published. This task does not merge
the DealerOS repository's main branch, redeploy DealerOS/MotorGeeks/CMS, change
the existing public website, attach its domain or alter DNS. The separate host
remains noindex pending domain cutover. External failure alerts and confirmation
email remain off as requested.

## Verification

Local unit/integration checks: `npm test`, 82 passed. Focused final content tests:
8 passed. `npm run typecheck`, `npm run lint` and `npm run verify:source` passed;
source verification checked 331 entries, 617 routes and 15 explicit exceptions.
The final `npm run build` passed, including production TypeScript compilation.

Final browser coverage: 76 distinct checks passed and one inventory case was
deliberately skipped because the full-site crawl covers that inventory. The
73-case run had 71 passes and one test-fixture failure: the locator excluded a
deliberately hidden contact rail while inspecting its positioning attribute.
The fixture was corrected to include hidden elements, and that exact check
passed on its focused rerun. A prior click-coordinate fixture also required
instant scrolling before hit-testing; no product change was needed for that.
The final source/DOM states and every distinct browser case therefore have a
passing result; the unsuccessful intermediate runs are retained as evidence.
After a published mobile screenshot exposed a footer navigation overlap during
intermediate scrolling, the rail guard was extended to footer links and copy.
All 17 final contact/legal/clearance checks passed, including four new cases
that actually click the footer company link at the formerly obstructed position.
The final correction passed typecheck, lint and production build again. No URL,
article text, server endpoint or storage behaviour changed in this last fix.
Tests
exercise validation, dependent makes/models, Royal Alloy/Royal Enfield isolation,
photo validation/retry, saved drafts, unknown receipts and immutable retry,
customer-facing error help, pagination, real links, legal pages and accessibility.
Fixtures do not create additional customer leads or place calls/messages.

Visual routes/states include home, all four valuation stages, purchase detail,
manufacturer, location, FAQs, contact, company/privacy, 404, complete make archive
pages including last pages, the main archive's last page and a genuine empty
category. Required viewports: 1440x900, 1280x800, 768x1024 and 390x844.
Screenshots are reviewed for wrapping, overflow, contrast, keyboard focus,
click targets and floating-control clearance. Original approved references are
not overwritten to absorb these deliberate changes.

Representative route/state coverage:

| Routes | States checked |
| --- | --- |
| `/`, `/get-a-valuation/` | Homepage, both manual selectors, registration fallback, all four form stages, validation, retained answers, upload/retry, receipt and technical-help states. |
| `/bike/`, `/bike/?page=17` | Main archive and last page, genuine pagination bounds. |
| `/bike-model/honda/` pages 1/2/5, `/bike-model/yamaha/?page=4`, `/bike-model/triumph/` | Complete make archives, captions, previous/next controls, last-page counts. |
| `/bike/ajs-cadwell-125-motorcycle-purchased-in-pagham-hampshire/`, `/bike/bmw-r1200gs-motorcycle-purchased-in-brighton-sussex/` | Populated purchase articles, removal of empty headings, restored links and floating rail clearance. |
| `/sell-your-bmw-motorcycle/`, `/sell-my-bike-in-brighton/`, `/faqs/` | Shared headers/navigation, crosslinks and surrounding content. |
| `/sell-your-indian-motorcycle/` | Genuine empty purchase category without fabricated cards. |
| `/privacy-policy/`, `/about-us/company-information/`, `/about-us/contact-us/`, `/terms-and-conditions/` | Legal/contact wording, wrapped copy, footer contacts and keyboard focus. |
| `/not-an-existing-bikebuyer-route/`, invalid archive queries | Genuine 404 response, readable CTA and navigation. |

Shared contact, legal, archive and article-link states were checked at every
standard viewport. The complete 617-route inventory also received the desktop
crawl below; it was not individually screenshot-tested at every viewport.

The final local Chromium crawl rendered all 617 source routes and linked
pagination, 682 URLs in total. It found no broken pages or fragments,
placeholders, horizontal overflow, JavaScript/console errors or failed network
requests. No new images were introduced; original assets remain hash-verified.
Deployment/build and hosted checks are recorded in the release addendum.
The earlier successful live enquiry BBUK-100003 / DealerOS lead 1751 with two
verified private photos remains the end-to-end reference; this content/contact
release does not change the receiver, queue, photo transport or storage schema.
Paid registration lookup is not exercised by this release's tests.

## Hosting decision before commercial launch

Source is stored in the DealerOS GitHub repository. The separate Vercel project
is deployed directly from the isolated saved source and is not linked for
automatic Git deployments. The dashboard's “Connect Git Repository” message
describes that publishing setting; it does not describe the DealerOS/Supabase
enquiry integration. No automatic deployment connection or branch policy is
changed in response to the owner's informational question.

Read-only account inspection confirmed the Vercel team is on Hobby with one
member. Vercel restricts Hobby to personal/non-commercial use. Pro currently
starts at US$20/month, plus additional usage and applicable taxes. Its processing
addendum applies to Pro/Enterprise, not Hobby. The production deployment setting
and the account's paid plan are separate matters.

The owner deferred the paid upgrade on 3 December 2026. No billing change, trial
or paid upgrade is made. The separate address is for review/testing; domain
cutover and commercial launch remain deferred.
The website corrections can be reviewed on the existing separate address, but
commercial hosting/processor readiness is still pending that decision. A London
database/function region is not a claim that all hosting/support/log processing
stays in the UK or that every required transfer assessment has been completed.

Primary references:

- [Companies House](https://find-and-update.company-information.service.gov.uk/company/15370058)
- [Incorporation jurisdiction](https://find-and-update.company-information.service.gov.uk/company/15370058/filing-history/MzQwNTU3NjQzMmFkaXF6a2N4/document)
- [Company website disclosures](https://www.gov.uk/running-a-limited-company/signs-stationery-and-promotional-material)
- [ICO privacy information](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/)
- [Vercel commercial use](https://vercel.com/docs/limits/fair-use-guidelines)
- [Vercel pricing](https://vercel.com/pricing)
- [Vercel processing addendum](https://vercel.com/legal/dpa)
