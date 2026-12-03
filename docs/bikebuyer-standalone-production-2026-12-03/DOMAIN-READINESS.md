# BikeBuyer UK domain readiness

Reviewed 3 December 2026. This records the remaining cutover work; it does not authorize or perform domain, DNS, billing or production configuration changes.

## Hosting and domain

The separate project currently serves `https://bikebuyer-uk-production.vercel.app/`; the BikeBuyer UK apex and `www` domains are not attached. The account inspection found the Vercel team on Hobby. Section 4 of the [current Vercel Terms of Service](https://vercel.com/legal/terms) restricts Hobby to personal or non-commercial use. Resolve hosting suitable for this commercial site before the public switch; the owner has deferred the paid-plan decision. This report makes no account-level DPA assertion.

Add and verify `bikebuyeruk.co.uk` and `www.bikebuyeruk.co.uk` on this project, obtain working HTTPS and choose one canonical public host. The existing site uses `https://www.bikebuyeruk.co.uk`. Preserve email DNS, including the observed MX target `mailserver.livemail.co.uk`; change only the website records needed for the agreed cutover. Retain existing mail authentication records.

## Public origins, indexing and permanent API access

In one production configuration update, set these three variables to the exact chosen canonical HTTPS origin, without a trailing slash:

- `BBUK_PUBLIC_ORIGIN`
- `BBUK_LEADS_ORIGIN`
- `BBUK_VRM_ORIGIN`

Set `BBUK_PUBLIC_INDEXABLE=true` and redeploy. Until then, the live Vercel address deliberately returns `Disallow: /`, noindex headers and an empty sitemap. The custom-domain metadata/sitemap regression test expects 616 indexable pages; the valuation form remains excluded. See [deployment origin handling](../../apps/bikebuyer-uk/src/content/site-deployment.ts), [robots](../../apps/bikebuyer-uk/src/app/robots.ts), [sitemap](../../apps/bikebuyer-uk/src/app/sitemap.ts) and [the custom-domain test](../../apps/bikebuyer-uk/tests/frontend-baseline.test.mjs).

Keep `BBUK_DEPLOYMENT_ORIGIN=https://bikebuyer-uk-production.vercel.app`, the immutable database identity and all scheduler URLs unchanged. Keep that permanent domain attached and its `/api/bike-buyer/*` routes serving directly. Signed workers require the exact permanent origin, method and path; old photo references also remain valid at this origin. See [worker authentication](../../apps/bikebuyer-uk/src/integrations/dealeros/worker-authentication.ts) and [photo delivery](../../apps/bikebuyer-uk/src/integrations/dealeros/photo-delivery.ts).

The current app has no canonical-host redirect. Configure public-page redirects from the alternate apex/`www` host and permanent Vercel host, preserving path and query. Exclude permanent-host `/api/bike-buyer/*` access: a blanket domain redirect would break signed scheduler calls. Merely changing the origin variables does not add host redirects.

## Existing URLs and redirects

Read-only comparison with the current public [sitemap index](https://www.bikebuyeruk.co.uk/sitemap_index.xml) found 314 advertised URL entries: 37 posts, 77 pages and 200 bike entries. All 313 legitimate URLs are directly present in the 617-page replacement. The sole omitted entry is `/test/`, intentionally not published. All 30 existing source/editorial redirects have valid destinations and unique source paths. This verifies sitemap coverage, not every historical or externally linked URL.

Two observed legacy pagination families still need handling:

- The public [bike archive](https://www.bikebuyeruk.co.uk/bike/) links `/bike/page/2/` and `/bike/page/20/`; the checked old page 2 returns 200. Replacement `/bike/page/2/` returns 404, while `/bike/?page=2` returns 200. The old archive has 20 pages and the new one 17, so choose a valid destination for excess old page numbers.
- The public [blog](https://www.bikebuyeruk.co.uk/blog/) links `/blog/page/2/` and `/blog/page/4/`. Both return 200 on the existing site and 404 on the replacement. Add appropriate redirects to the new archive pagination.

The replacement also returns 404 for `/sitemap_index.xml`. Redirect the old sitemap entrypoint to `/sitemap.xml` and update any submitted sitemap reference at launch. Current route redirects are in [the redirect helper](../../apps/bikebuyer-uk/src/content/bike-buyer-redirects.ts); legacy pagination is not covered there.

## Acceptance and rollback still required

The separate Vercel deployment has already delivered a real test enquiry and photos into DealerOS. The actual BikeBuyer UK domain has not yet been tested against this app. After configuration, verify HTTPS and canonical redirects, indexing headers/robots/sitemap, registration lookup, draft saving, one enquiry with photos arriving in DealerOS, and successful native scheduler calls at the unchanged permanent Vercel API origin.

A restorable backup of the existing public WordPress database, uploads and configuration has not been confirmed. The preserved Sean source ZIP is a different backup. Confirm the WordPress backup and record the current website DNS/rollback target before switching; retain the existing hosting for rollback.

Failure alerts and customer confirmation email remain disabled and deferred. They are separate from the working durable enquiry/photo delivery path. No billing, domain, DNS, email-DNS or production environment changes were made by this readiness review.
