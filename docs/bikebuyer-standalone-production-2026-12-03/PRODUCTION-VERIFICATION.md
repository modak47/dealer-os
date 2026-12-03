# BikeBuyer standalone production verification

Recorded 3 December 2026, Europe/London (UTC).

Historical initial release. The latest deployment and audit corrections are
recorded in [published release verification](AUDIT-RELEASE-VERIFICATION.md).

## Production deployment

- Project: `bikebuyer-uk-production` / `prj_qRDlc3J0WV0PAkiospOs64TgTa3y`.
- Current production deployment: `dpl_AUxKRXNbuLSi7PWJgJNkTYYGfuSf`.
- Public address: <https://bikebuyer-uk-production.vercel.app/>.
- Root: `apps/bikebuyer-uk`; Node 24; Next 16.4.6; server functions in London.
- Anonymous home and valuation form return HTTP 200. No share token/login is
  required. The worker endpoint returns HTTP 401 without authentication.
- Build-time production preflight passed every required configuration check;
  Vercel build and type checking passed. The deployment is current production,
  not a preview deployment. The parallel host intentionally remains noindex.

No current public domain was attached, transferred or repointed. Existing
DealerOS deployment `dpl_7XFSrJFvQKrsk5DWX15onzPutEHW` and MotorGeeks deployment
`dpl_F8rgE3F1LSMsQZuwnoGR54Fvb1cD` remained current. Sean's CMS repository,
deployments and old queue were not replaced. The new source is published on its
own branch; main is not merged because it predates separately deployed receiver
work. Future updates must use the app's isolated project, not a DealerOS-root
production deployment. This initial release was deployed with the authenticated
Vercel CLI; automatic Git deployments are not configured for the new project.

## Real hosted acceptance

The production form was exercised without API mocks or a manual worker call.
One synthetic enquiry with two labelled test JPEGs was submitted once at
14:11 UTC and automatically reached delivered status within 11 seconds.

- Customer reference: `BBUK-100001`.
- Submission: `e0bd1185-38c7-450c-8157-cf40011cde22`.
- DealerOS lead: **1749**, source `bike_buyer_uk`, status `new`, consent true.
- Exactly one matching DealerOS lead, one completed photo batch, two uploaded
  photo records and two corresponding private Storage objects were verified.
- Both downloaded JPEGs matched the normalized staging bytes by SHA256 and size
  (28,867 and 28,710 bytes). No image URLs, receipt capabilities or credentials
  are recorded here.
- Answer drafts and photo drafts survived real database save/reload.
- Replaying the exact frozen accepted request returned HTTP 200 with the same
  reference and delivered state; it did not allocate a new reference.

Hosted home and form were checked at 1440x900, 1280x800, 768x1024 and 390x844:
HTTP 200, no horizontal overflow and no unexpected request, page or console
errors. Catalogue HTTP 503 is the preserved optional manual-entry fallback.
Synthetic screenshots and frozen receipt/upload capabilities remain in a private
operations directory outside Git. A real registration-number lookup was not
sent during this synthetic enquiry; proxy readiness and automated lookup tests
were checked separately.

DealerOS `/website-leads/1749` was also rendered locally with the existing
non-production visual-test header against the real production read-only lead
API and signed Storage images. Both photos loaded, customer details displayed,
and gallery Previous/Next/Escape controls worked at all four standard viewports.
There were no unexpected JavaScript/network errors or page overflow. Browser
mutations were blocked. The separate staff-protected referrals request returned
401 and was not replaced or counted as verified. Production authentication and
the DealerOS deployment were not changed.

## Visual and automated checks

`npm run test:comparison` / Playwright exercised the original and copied home,
all four form stages at the four standard viewports, representative brand/local/
purchase/FAQ/privacy/terms/contact pages and the source 404 design. Accepted
source/copy captures had zero differing pixels; the home was rechecked after the
nonvisual accessibility correction. All 617 copied routes returned successful
HTTP responses. Validation, registration handoff with synthetic provider data,
retained answers, photo failure/retry, receipt, aliases and genuine 404 status
were exercised. Axe home/form checks found no WCAG violations.

`npm test` passed 55/55 tests, including real local PostgreSQL/PGlite schema,
grant/RLS, retry, photo quota/normalization/ownership, native HMAC compatibility,
nonce/replay and signed cleanup-failure acknowledgement tests. The suite also
passed from the clean publishing checkout based directly on GitHub main.
`npm run typecheck`, `npm run lint` and `npm run build` passed. Production-only
dependency audit reported zero vulnerabilities.

Staged whitespace checking found only two inherited trailing spaces in the
original font licence files; these byte-identical licensed assets were preserved.
Development-only audit findings are separate from the production graph. The
Windows `cross-spawn` advisory was addressed by a targeted compatible lockfile
update; remaining moderate findings are in development lint tooling.

## DealerOS database and schedules

Owner-guarded additive operations 001 through 005 were applied only to DealerOS
Supabase `ejtbbpiqwytcyvromalw`. Runtime connection identity, verified TLS,
restricted role and denial of customer-table/Vault reads were checked. New
Vault bindings were transferred in memory into the new Vercel project only.
The one-time provisioning helper was dropped after binding verification.

Actual native `pgsql-http` calls to production returned authenticated HTTP 200
for delivery, maintenance and retention. These probes used short-lived signed
requests and exact signed response verification. No reusable secret went into
`pg_net` or publicly readable HTTP tables. Delivery acceptance additionally
requires both source and DealerOS photo cleanup to report `ok`.

The three new schedules were enabled at 14:13:12 UTC:

- `bbuk_website_delivery_v1`: every five minutes.
- `bbuk_website_maintenance_v1`: every five minutes.
- `bbuk_website_retention_v1`: 03:23 UTC daily.

The first real scheduled delivery and maintenance executions at 14:15 UTC both
recorded `succeeded`. Daily retention was verified by the native authenticated
probe; its next daily scheduled execution was not waited for.

The permanent Vercel origin remains their target after future domain cutover.
Drafts expire after seven days; unattached uploads after 24 hours. Delivered
photos and duplicate queue payloads expire after 30 days. Unresolved enquiries
and their photos remain for retries; canonical DealerOS lead records remain.
Both photo allowances are 200 MiB. Failure alerts and customer email remain off.

The available provider physical backup was completed at 03:02:05 UTC on
3 December (backup 2447235392). It was not restore-tested. This statement does
not replace the separate exact-source archive preservation record.
