# Bike Buyer UK

Independent public website inside the DealerOS repository. The visible design,
four-stage valuation journey, 617 page snapshots and assets come from Sean's
`motorcycle-cms` release candidate `701d1b4`. This app has no CMS login,
publication service or CMS database dependency. The original repository and its
source snapshot remain available for Sean's future work.

Production address: <https://bikebuyer-uk-production.vercel.app/>.
Vercel project: `bikebuyer-uk-production`; application root: `apps/bikebuyer-uk`;
Node 24, Next 16.4.6, London server runtime. This project is separate from the
existing DealerOS, MotorGeeks and CMS deployments. No current public domain is
attached or transferred.

## Automatic Git publishing

The Vercel project is connected to `modak47/dealer-os` and tracks
`codex/bikebuyer-production` as its production branch. Push website updates to
that branch. Vercel builds `apps/bikebuyer-uk` with its existing production
configuration and automatically assigns the separate Vercel address after a
successful build. A failed build leaves the last successful version serving.
The app-level `.vercelignore` keeps this site included in Git builds while the
repository-root ignore file continues to exclude it from DealerOS CLI uploads.

The repository's `main` branch and the original CMS have their own deployment
workflows. This connection does not attach the existing public BikeBuyer domain
or change the hosting plan. Production preflight remains part of every build;
application startup does not run database provisioning or schema migrations.

## Development and verification

Run these commands from this directory, using the app's own lockfile:

```sh
npm ci
npm run dev:visual
npm test
npm run typecheck
npm run lint
npm run build
npm run test:visual
```

Visual tests use synthetic API fixtures and must never be redirected to a live
customer integration. `npm run test:comparison` starts the preserved local source
and copy and compares their rendered pages. See `scripts/run-visual-comparison.mjs`
for source-worktree settings. Production builds additionally run
`npm run preflight:production` through `vercel.json`.

## Enquiries and photos

The server saves drafts and accepted enquiries in DealerOS Supabase project
`ejtbbpiqwytcyvromalw`, in this app's private `bike_buyer_private` schema using
restricted role `bbuk_website_app`. It verifies the role and immutable project
identity on each database transaction. No database credential is sent to browsers.

After durable acceptance, the app automatically delivers to the existing
DealerOS BikeBuyer integration. It uses a stable submission ID for retry safety,
transfers normalized JPEG photos into private DealerOS Storage and acknowledges
the complete photo manifest before marking delivery complete. Three separate
database schedules retry delivery, remove expired drafts/photos and redact old
duplicate queue payloads. Schedule requests and responses use short-lived HMAC
proofs; the reusable worker key stays private.

Drafts last seven days. Unattached photos expire after 24 hours. Successfully
delivered photos and duplicate queue payloads have 30-day retention; unresolved
enquiries and their attached photos remain available for delivery retries.
Canonical DealerOS lead records remain. Photo staging and receiver allowances
are each 200 MiB. Customer
confirmation email and the proposed failure alert system remain disabled.

`docs/operations/001` through `005` describe the additive database setup. They
are owner operations with explicit identity guards, not app-startup migrations.
Do not rerun provisioning or rotate production credentials to reproduce a build.
Environment variable names and required settings are in `.env.example`; actual
secrets belong in the new Vercel project's production environment.

Manual entry uses linked make and model dropdowns in the homepage start panel
and the complete valuation form. The owner's supplied catalogue contains 98
cleaned makes and 1,768 matching model pairs. Selecting a different make clears
the previous model; only that make's models are offered. Seven ambiguous source
rows are retained for review rather than published as selectable pairs. The
stray numeric Royal Enfield row was recovered and its duplicate removed.

The frozen catalogue, source checksum, exact normalization rules and excluded
rows are in `data/bike-buyer/motorcycle-catalogue.json`. Its importer accepts the
owner's tab-separated make/model file; `--check` verifies the generated data
without rewriting it. This is bundled user-provided data, with no CMS, paid
catalogue provider, API credential or external licence configuration. Existing
saved/registration-lookup details remain reviewable when absent from this list;
new unlisted bikes can use the contact links. Registration lookup still uses the
existing DealerOS proxy.

Technical form failures provide WhatsApp, telephone and email help beside the
existing retry flow. Answers, acknowledged photos and frozen submission identity
remain available; a contact link does not automatically transmit them or create
another enquiry. This customer help is independent of the disabled alert system.

## Later domain cutover

Keep the permanent Vercel address attached: private delivery schedules use it
even after a custom domain is introduced. Before changing DNS, add and verify
the chosen custom domain on this project, set `BBUK_PUBLIC_ORIGIN`,
`BBUK_LEADS_ORIGIN` and `BBUK_VRM_ORIGIN` to the exact canonical HTTPS origin,
and set `BBUK_PUBLIC_INDEXABLE=true`. Keep `BBUK_DEPLOYMENT_ORIGIN` and the
private database identity at the permanent Vercel origin. Redeploy, then change
the intended domain's DNS and configure public-page canonical redirects while
preserving worker API access on the permanent Vercel host. Verify HTTPS, metadata,
sitemap, draft saving, submission and photo delivery. Previously accepted photo
URLs at the permanent origin remain supported.

The parallel Vercel address currently returns noindex metadata and a disallowing
robots file. It is a production deployment; indexing is intentionally deferred
until domain cutover. No CMS migration is needed for that cutover.

Root-level evidence is in
`docs/bikebuyer-standalone-production-2026-12-03/`. Deploy from isolated release
staging with the explicit new project link; root DealerOS `.vercelignore`
deliberately excludes this separate app from DealerOS-root CLI uploads.
