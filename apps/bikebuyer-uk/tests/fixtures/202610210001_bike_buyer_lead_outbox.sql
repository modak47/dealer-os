-- Apply only to the explicitly selected staging database, not live data.
-- Isolated from CMS editor tables; public/Supabase browser roles receive no access.
create schema if not exists bike_buyer_private;
revoke all on schema bike_buyer_private from public;
create table if not exists bike_buyer_private.outbox (
 id text primary key check (id ~ '^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$'),
 brand text not null default 'bike-buyer-uk' check (brand='bike-buyer-uk'),
 payload jsonb not null check (payload->>'external_submission_id'=id),
 payload_hash text not null, receipt_hash text not null,
 state text not null default 'pending' check (state in ('pending','processing','delivered','failed')),
 attempts integer not null default 0, next_attempt_at timestamptz not null default now(),
 locked_until timestamptz, lease_token text, dealer_lead_id text, error_code text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists bbuk_outbox_due on bike_buyer_private.outbox(next_attempt_at) where state in ('pending','processing');
create table if not exists bike_buyer_private.rate_windows (
 key text primary key, count integer not null default 1, expires_at timestamptz not null
);
revoke all on all tables in schema bike_buyer_private from public;
alter table bike_buyer_private.outbox enable row level security;
alter table bike_buyer_private.rate_windows enable row level security;
-- Grant an explicit server-only runtime role USAGE and SELECT/INSERT/UPDATE/DELETE
-- and role-specific policies as described in docs/bike-buyer/LEADS-OPERATIONS.md.
-- No anon/authenticated policies are created. Payloads are never browser-readable.
