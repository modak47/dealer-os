# Photo capacity and private HTTP boundary

Initial read-only DealerOS snapshot checked 3 December 2026 in the explicitly selected
Supabase project `ejtbbpiqwytcyvromalw` (`autotrader-data`). Queries returned
function/permission metadata and aggregate byte counts only. The inspection role
bypassed RLS, so the totals were not filtered by the new app's policies.
The following observations describe that initial snapshot. The later deployment
workstream's applied changes are recorded separately at the end.

## Receiver capacity

The hosted `public.bbuk_photo_transfer(bigint,text,text,jsonb)` body exactly
matched `supabase/migrations/20261103142428_bikebuyeruk_photo_transfer.sql`.
Its normalized body SHA256 was
`21c25f65104cdd17e192db64a05e0078a7f69527503520a72a0a004fb1552474`.

The allowance is hardcoded to **52,428,800 bytes (50 MiB)**. It sums every
non-removed `lead_photos` reservation in the existing `motorgeeks-seller-photos`
bucket's `bike-buyer-uk/` prefix. It includes uploaded/completed photos and every
incomplete reservation's declared bytes, including bytes not uploaded yet.
Other prefixes are excluded.

Completed batches remain counted until the existing cleanup removes their objects
and marks them removed after 30 days from batch completion. Age alone does not
release the allowance. Incomplete batches cannot use completed-only expiry and
need operational review if they remain unresolved. Existing reservation retries
are idempotent and do not reserve the bytes again.

At inspection there were six photos in four completed batches, totaling
**161,002 bytes (about 0.154 MiB)**. Physical Storage object counts/bytes matched.
There were no incomplete batches or completed batches eligible for 30-day expiry.
The standalone app's photo stage was empty. These are a snapshot, not continuing
monitoring or evidence about typical customer photo sizes.

For illustration, an otherwise empty allowance holds roughly these numbers of
enquiries when each contains five processed photographs:

| Average photo | 50 MiB allowance | 200 MiB allowance |
| --- | ---: | ---: |
| 250 KiB | 40 enquiries | 163 enquiries |
| 500 KiB | 20 enquiries | 81 enquiries |
| 1 MiB | 10 enquiries | 40 enquiries |

The same bytes can remain staged in the standalone database for the configured
30-day delivered retention period. Both allowances matter. Ten enquiries per day
with five 500 KiB photographs need about 732 MiB across 30 days, so 200 MiB is a
bounded initial allowance rather than a guarantee for that volume.

## Prepared bounded change

At the initial read-only snapshot,
`apps/bikebuyer-uk/docs/operations/005-receiver-photo-capacity.sql` was a prepared,
unapplied proposal. It requires the exact project identity, explicit owner choice
from 50 through 200 MiB, the reviewed receiver body hash, its existing owner and
its service-role-only execution ACL. It adds one owner-writable quota row with
server-only reads and replaces only the hardcoded comparison. A missing row fails
closed for new reservations. It preserves authentication, lead/submission
ownership, immutable manifests, row/advisory locks, image/batch bounds, other
prefixes and 30-day completed-only expiry.

The receiver currently has no environment-configurable allowance. The prepared
database change would permit later owner updates within 50–200 MiB without a
DealerOS API deployment. The standalone app's staging setting and production
preflight are separate; their existing 50 MiB approval must be adjusted together
if 200 MiB is selected. Larger limits require an explicit review of the bounds and
actual volume. This soft allowance does not allocate storage or change a hosting
plan; provider capacity still applies.

Four local PGlite tests exercised the real checked-in receiver function, exact
200 MiB acceptance and over-budget refusal, unchanged owner/ACL/invoker settings,
prefix isolation, ownership/manifests/retries, completed-only expiry, missing
configuration and atomic guard failures. All four passed. This QA did not apply
the capacity proposal or alter production data.

## HTTP access boundary

Existing `pg_net` request and response tables remained PUBLIC-readable, including
through the new runtime's PUBLIC membership. No global ACL changes were made.
This grant cannot be denied to one role while retaining it for PUBLIC.

The new scheduler uses a separate synchronous HTTP extension in
`bike_buyer_http`. The extension and all 19 native functions are owned by
`supabase_admin`; all 19 are extension members. Their PUBLIC EXECUTE grants remain
in place, and `postgres` has no EXECUTE grant option on them. Per-function revoke
success must not be claimed.

The effective boundary is the `postgres`-owned private HTTP schema: PUBLIC,
`anon`, `authenticated` and `bbuk_website_app` lack USAGE. The private job wrapper
also denies these callers EXECUTE, and the browser/runtime roles cannot select
Vault decrypted secrets. The inspected wrapper called the private synchronous
HTTP function and contained no `net.http_*` calls. At inspection all three new
jobs were inactive, their commands contained only the private wrapper call, and
zero current `pg_net` requests targeted the new site's worker paths.

The guarantee is that new credentials stay out of the existing public queue;
`pg_net` itself has not become private. Signed scheduler transport and its hosted
acceptance are verified separately before activation.

## Root deployment update, recorded 3 December 2026 at 14:01:30 UTC

The primary deployment agent reported the following applied provider changes.
These are separate from this reviewer's earlier read-only observations; the
reviewer did not perform the provider writes.

- `001-private-store.sql` and `002-runtime-provisioning.sql` were applied. The
  newly generated scoped runtime credential was stored in Vault and bound
  privately in Vercel. The deployment workstream verified the restricted role
  and database TLS connection. No credential values are reproduced here.
- `003-private-scheduler.sql` was installed inactive. The signed
  `004-signed-scheduler-transport.sql` replacement was applied before any new job
  invocation. It sends a short-lived request HMAC, atomically consumes its nonce
  in the app, and requires a signed acknowledgement of the exact response bytes.
- `005-receiver-photo-capacity.sql` was applied with **200 MiB**. The deployment
  workstream also bound the standalone staging allowance to 200 MiB; the reviewed
  application preflight now requires that matching value.
- At this update the new app had not yet been deployed. The deployment agent
  would capture a real native SQL-to-hosted-app signed roundtrip and hosted
  enquiry/photo acceptance after deployment, before scheduled activation.

The original 50 MiB function hash and 161,002-byte count above are retained as
the pre-change audit evidence. The applied receiver now uses the bounded quota
row; those earlier hardcoded-limit observations are not its current configuration.

## Final static review follow-up

Review of the HMAC, one-use nonce, signed response, receipt-owned acceptance and
retention paths found one scheduler acceptance issue: a valid signed HTTP 200
could carry `photo_cleanup` or `dealer_photo_cleanup` as unavailable while cron
still recorded success. The backend owner corrected the source wrapper to require
both fields to be exactly `ok`, using `IS DISTINCT FROM` so missing/null fields
also fail closed. Its tests cover unavailable, unconfigured, missing and null
flags as well as valid pending work. The reviewer independently read the fix;
the backend owner reported all three crypto/native-wrapper tests passing.

The updated `004-signed-scheduler-transport.sql` revision must be applied before
activation; the initial applied revision in the 14:01:30 update predates this
follow-up. This check does not roll back an enquiry already committed by the
application. A later tick can retry cleanup. No other P1/P2 source issue was
identified in this review. Hosted native transport and enquiry/photo acceptance
remain deployment checks rather than claims established by static review.
