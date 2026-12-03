# Standalone BikeBuyer backend

This app keeps Sean's draft, photo and enquiry HTTP contracts. Its durable store is a new isolated `bike_buyer_private` schema in DealerOS Supabase `ejtbbpiqwytcyvromalw`. It never connects to the previous CMS database, reads its queue or changes its jobs. Final leads, VRM lookup and photo transfer use the existing server-only scoped DealerOS integration key. Customer email and failure alerts are absent and remain off.

Apply the prepared SQL only through the verified DealerOS owner connection. The expected-project custom setting is an operator assertion after independently checking the provider target, and the runtime additionally verifies its pinned URL, restricted role and owner identity on every transaction. Before the first migration, set these nonsecret session markers in the same execution:

```sql
select set_config('bbuk.expected_project_ref','ejtbbpiqwytcyvromalw',false);
select set_config('bbuk.deployment_origin','https://<new-production-project>.vercel.app',false);
```

1. `001-private-store.sql` aborts on an existing schema/role and creates the isolated store plus `bbuk_website_app` without a password. It uses the five required private queue/draft/photo tables, no confirmation-email table, and customer references starting `BBUK-100001`. The identity marker is runtime-readable and owner-writable only. Runtime cannot delete enquiries, reset the reference sequence, inherit other roles or access DealerOS business tables.
2. `002-runtime-provisioning.sql` defines an owner-only helper. Its explicit invocation generates credentials only inside that transaction and stores the database URL, rate secret and worker secret in private Vault. For this DealerOS project the verified pooler host is `aws-1-eu-west-2.pooler.supabase.com`; use `select bike_buyer_private.provision_website_runtime('aws-1-eu-west-2.pooler.supabase.com',6543);`. The function returns names only. It aborts if the names already exist, preserving existing credentials on retries. Transfer values directly from Vault into private Vercel bindings, without human-visible SQL/CLI output. The app never reads Vault. The existing DealerOS API key is supplied separately through its already approved private file.
3. Verify the production app's private configuration and live read/write/photo path, then install `003-private-scheduler.sql`. It creates only new inactive jobs with a fail-closed function stub. The existing `pg_net` queue is PUBLIC-readable, so these jobs use the separately installed private synchronous `http` extension instead. An existing HTTP extension/schema causes a stop for consumer review; no existing extension is moved. Supabase's managed HTTP routines may retain PUBLIC EXECUTE because `postgres` cannot revoke grants owned by `supabase_admin`; denied USAGE on the dedicated namespace is the enforced boundary, checked explicitly for browser/runtime roles.
4. Keep all three jobs/config flags inactive and apply `004-signed-scheduler-transport.sql`, then deploy the matching app and perform a native signed roundtrip before activation. HTTP 1.6 hardcodes redirects for non-HEAD requests, so the scheduler never transmits the reusable worker secret. It sends a 120-second HMAC bound to POST, the permanent canonical URL, timestamp and random nonce. The app validates the signature before atomically consuming the nonce in `rate_windows`. It signs the exact UTF-8 response body, status and request context; SQL verifies that acknowledgement before accepting JSON/status. A foreign redirect cannot forge a healthy acknowledgement or use the proof for another method/path/origin, and the nonce prevents replay. A delivery run succeeds only when both staging and DealerOS photo-cleanup flags are `ok`; signed HTTP 200 cannot hide failed/skipped retention work. Durable enquiry updates remain committed when cron records that cleanup failure. The owner wrapper stores neither headers nor response bodies. The proper HTTP 1.6 setter/reset APIs enforce its timeout and TLS checks. Manual Bearer authentication remains for operator-only fetches that reject redirects.

Private app bindings:

| Binding | Value/source |
| --- | --- |
| `BBUK_LEADS_ACCEPT` | `true` only after the new store is configured |
| `BBUK_LEADS_ORIGIN` | Current new website origin, initially its own production Vercel origin |
| `BBUK_DEPLOYMENT_ORIGIN` | Permanent production Vercel origin, matching the immutable owner marker |
| `BBUK_LEADS_DATABASE_ROLE` | `bbuk_website_app` |
| `BBUK_LEADS_DATABASE_URL` | Vault `bbuk_website_runtime_database_url`; only this DealerOS project and role are accepted |
| `BBUK_LEADS_DATABASE_CA` | Verified DealerOS database CA certificate; TLS certificate and hostname validation remain enabled |
| `BBUK_LEADS_RATE_SECRET` | Vault `bbuk_website_rate_secret` |
| `BBUK_LEADS_WORKER_SECRET` | Vault `bbuk_website_worker_auth` |
| `BBUK_LEADS_DELIVER` | `true` after receiving API/photo readiness is verified |
| `BBUK_DELIVERY_START_AT` | Explicit activation timestamp in ISO format; applies to row creation time |
| `DEALEROS_BIKEBUYERUK_LEADS_URL` | Existing `https://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/leads` |
| `DEALEROS_BIKEBUYERUK_VRM_URL` | Existing `https://dealer-os-ten.vercel.app/api/integrations/bikebuyeruk/vrm-lookup` |
| `BIKEBUYERUK_LEADS_API_KEY` | Existing privately supplied integration key, server-only |
| `BBUK_PHOTO_DELIVERY` | `dealeros-storage` (required) |
| `BBUK_PHOTOS_ENABLED` | `true` after photo readiness succeeds |
| `BBUK_PHOTO_RETENTION_DAYS` | Preserve the approved explicit period; receiver completion retention is 30 days |
| `BBUK_PHOTO_STORAGE_BUDGET_MB` | `200` MiB, matching the bounded receiver capacity installed by operation 005 |
| `BBUK_LEAD_RETENTION_DAYS` | Explicit approved delivered-enquiry period, 30–730 days; do not enable retention cron before setting it |
| `BBUK_VRM_LOOKUP_ENABLED`, `BBUK_VRM_ORIGIN` | `true`, and the current new website origin |

The runtime accepts only verified TLS connections to `db.ejtbbpiqwytcyvromalw.supabase.co` or a Supabase pooler with username `bbuk_website_app.ejtbbpiqwytcyvromalw`. Extra connection-string query parameters are rejected because they can override the host/user. The pool contains at most three connections. Local database exceptions require an explicit nonproduction flag and still require the isolated owner identity.

Drafts retain versioned token ownership and seven-day expiry. Photos are bounded, decoded, metadata-stripped JPEGs stored privately with hashed read/owner capabilities; unsubmitted photographs expire and unresolved submitted photographs remain available for retries. Saving an enquiry commits the frozen payload, receipt hash, reference and claimed photos in one transaction before background delivery. The backend uses current standalone-origin privacy/terms URLs with the copied notice version; receipt-owned retries retain the originally accepted URLs/version after domain changes. Delivered redaction keeps only the submission ID and that public notice metadata, receipt/payload hashes and operational bookkeeping. A crash or failed transfer retains the original identity. The worker claims a two-minute lease, uses one shared 80-second transport budget and marks delivery only after the complete private DealerOS photo batch is acknowledged. A lost lease cannot report success.

The existing DealerOS receiver limits each batch to ten photos. Its original BikeBuyer storage prefix allowance was 50 MiB; guarded operation `005-receiver-photo-capacity.sql` installed a bounded owner-controlled configuration at 200 MiB for this release. The production app's explicit staging allowance also remains 200 MiB. Completed-photo retention is 30 days; incomplete receiver batches remain for retries and require operational review if they consume the allowance. Do not silently widen either budget. The app returns `email: "not_configured"` for compatibility and creates no email jobs.

For later DNS cutover, update current origin bindings together while keeping `BBUK_DEPLOYMENT_ORIGIN` and the database marker unchanged. Frozen queue/photo references may use only the current origin or that permanent Vercel origin. The worker transfers stored bytes to DealerOS directly, so those old capability URLs remain deliverable without requiring the old CMS. The new cron always calls the permanent Vercel address with canonical trailing-slash API URLs; keep that API audience serving directly rather than redirecting it to a custom domain. A changed audience fails authentication. Existing public-site DNS and old preview queues are unaffected by this setup.

Local checks: `npm run typecheck`, backend ESLint, and `node --test tests/*.test.mjs`. Regression tests cover the original contract/normalizer/outbox behavior and the new store identity/RLS, draft versions, photo retries, domain cutover, lease ownership and owner provisioning/scheduler logic. Real PostgreSQL pgcrypto and Node HMAC interoperability, one-use nonces and exact body/status acknowledgement integrity are tested. Historical SQL in `tests/fixtures` is test-only provenance; provisioning uses only the guarded files in this directory. Mocked HTTP transport tests cannot prove the hosted extension, real database certificate/pooler connectivity, deployed secrets, cron scheduling or the DealerOS UI gallery; verify those against the new production app before declaring activation complete. HTTP1.6 behavior was checked against the [upstream source](https://github.com/pramsey/pgsql-http/blob/v1.6.0/http.c).
