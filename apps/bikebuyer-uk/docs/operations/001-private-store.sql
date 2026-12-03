-- PREPARED FOR THE NEW STANDALONE APP ONLY. Do not run against Sean's CMS.
-- Model provenance: motorcycle-cms release candidate 701d1b4, private-store
-- migrations 202610210001, 202610230002 and 202610230003. CMS/media/publication
-- objects and confirmation_emails are deliberately absent; customer email is off.
-- The operator must independently verify DealerOS project ejtbbpiqwytcyvromalw
-- in the provider dashboard, then set bbuk.expected_project_ref to that exact
-- reference in this same SQL execution. An unset/wrong marker aborts all DDL.
-- Also set bbuk.deployment_origin to the new app's permanent single-label HTTPS
-- Vercel origin. The identity keeps it pinned for later custom-domain cutovers.
-- Creates a restricted login WITHOUT a password. Credential provisioning is a
-- separate reviewed server-side step; never paste passwords/URLs into SQL history.
begin;

do $guard$
begin
 if current_database()<>'postgres' or current_user<>'postgres'
  or current_setting('bbuk.expected_project_ref',true) is distinct from 'ejtbbpiqwytcyvromalw'
 then raise exception 'Verified DealerOS project selection is required'; end if;
 if coalesce(current_setting('bbuk.deployment_origin',true),'')
  !~ '^https://[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.vercel\.app$'
 then raise exception 'Verified standalone Vercel deployment origin is required'; end if;
 if exists(select 1 from pg_namespace where nspname='bike_buyer_private')
  or exists(select 1 from pg_roles where rolname='bbuk_website_app')
 then raise exception 'Refusing an existing Bike Buyer private store or runtime role; inspect before retrying'; end if;
end $guard$;

create schema bike_buyer_private;
revoke all on schema bike_buyer_private from public;
create role bbuk_website_app login noinherit nosuperuser nocreatedb nocreaterole
 noreplication nobypassrls connection limit 8;
grant connect on database postgres to bbuk_website_app;

create table bike_buyer_private.project_identity(
 singleton boolean primary key default true check(singleton),
 application text not null check(application='bikebuyer-uk-standalone'),
 project_ref text not null check(project_ref='ejtbbpiqwytcyvromalw'),
 schema_version integer not null check(schema_version=1),
 deployment_origin text not null check(deployment_origin ~ '^https://[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.vercel\.app$')
);
insert into bike_buyer_private.project_identity values(true,'bikebuyer-uk-standalone','ejtbbpiqwytcyvromalw',1,current_setting('bbuk.deployment_origin'));

-- Separate production reference range avoids Sean's existing preview references.
create sequence bike_buyer_private.customer_reference_seq start 100001;
create table bike_buyer_private.outbox(
 id text primary key check(id ~ '^[A-Za-z0-9][A-Za-z0-9._:-]{0,119}$'),
 brand text not null default 'bike-buyer-uk' check(brand='bike-buyer-uk'),
 payload jsonb not null check(payload->>'external_submission_id'=id),
 payload_hash text not null,receipt_hash text not null,
 state text not null default 'pending' check(state in ('pending','processing','delivered','failed')),
 attempts integer not null default 0,next_attempt_at timestamptz not null default now(),
 locked_until timestamptz,lease_token text,dealer_lead_id text,error_code text,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 customer_reference text default ('BBUK-'||nextval('bike_buyer_private.customer_reference_seq')),
 submitted_answers jsonb,reference_in_payload boolean not null default false
);
create index bbuk_outbox_due on bike_buyer_private.outbox(next_attempt_at) where state in ('pending','processing');
create unique index bbuk_customer_reference on bike_buyer_private.outbox(customer_reference);
create table bike_buyer_private.rate_windows(
 key text primary key,count integer not null default 1,expires_at timestamptz not null
);
create table bike_buyer_private.photo_sessions(
 owner_hash text primary key check(length(owner_hash)=64),created_at timestamptz not null default now()
);
create table bike_buyer_private.photos(
 id uuid primary key,owner_hash text not null references bike_buyer_private.photo_sessions(owner_hash),
 read_hash text not null check(length(read_hash)=64),
 bytes bytea not null check(octet_length(bytes) between 1 and 4194304),
 width integer not null check(width between 100 and 2048),height integer not null check(height between 100 and 2048),
 submission_id text references bike_buyer_private.outbox(id),created_at timestamptz not null default now(),
 expires_at timestamptz default now()+interval '24 hours'
);
create index bbuk_photos_owner on bike_buyer_private.photos(owner_hash);
create index bbuk_photos_cleanup on bike_buyer_private.photos(expires_at);
create table bike_buyer_private.drafts(
 id uuid primary key,token_hash text not null check(length(token_hash)=64),
 version integer not null check(version>0),payload jsonb not null check(octet_length(payload::text)<=50000),
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),expires_at timestamptz not null
);
create index bbuk_drafts_expiry on bike_buyer_private.drafts(expires_at);

-- Revoke both PUBLIC and any provider default grants, scoped only to these new
-- objects. Existing DealerOS schemas/tables/functions/default privileges stay intact.
revoke all on all tables in schema bike_buyer_private from public;
revoke all on all sequences in schema bike_buyer_private from public;
do $browser_grants$
declare browser_role text;
begin
 foreach browser_role in array array['anon','authenticated','service_role'] loop
  if exists(select 1 from pg_roles where rolname=browser_role) then
   execute format('revoke all on schema bike_buyer_private from %I',browser_role);
   execute format('revoke all on all tables in schema bike_buyer_private from %I',browser_role);
   execute format('revoke all on all sequences in schema bike_buyer_private from %I',browser_role);
  end if;
 end loop;
end $browser_grants$;

alter table bike_buyer_private.project_identity enable row level security;
alter table bike_buyer_private.outbox enable row level security;
alter table bike_buyer_private.rate_windows enable row level security;
alter table bike_buyer_private.photo_sessions enable row level security;
alter table bike_buyer_private.photos enable row level security;
alter table bike_buyer_private.drafts enable row level security;

grant usage on schema bike_buyer_private to bbuk_website_app;
grant select on bike_buyer_private.project_identity to bbuk_website_app;
create policy bbuk_website_identity_read on bike_buyer_private.project_identity
 for select to bbuk_website_app using(singleton and application='bikebuyer-uk-standalone'
  and project_ref='ejtbbpiqwytcyvromalw' and schema_version=1);
grant select,insert,update on bike_buyer_private.outbox,bike_buyer_private.rate_windows,
 bike_buyer_private.photo_sessions,bike_buyer_private.photos,bike_buyer_private.drafts to bbuk_website_app;
grant delete on bike_buyer_private.rate_windows,bike_buyer_private.photo_sessions,
 bike_buyer_private.photos,bike_buyer_private.drafts to bbuk_website_app;
grant usage,select on sequence bike_buyer_private.customer_reference_seq to bbuk_website_app;
create policy bbuk_website_outbox on bike_buyer_private.outbox
 for all to bbuk_website_app using(brand='bike-buyer-uk') with check(brand='bike-buyer-uk');
create policy bbuk_website_rates on bike_buyer_private.rate_windows
 for all to bbuk_website_app using(true) with check(true);
create policy bbuk_website_photo_sessions on bike_buyer_private.photo_sessions
 for all to bbuk_website_app using(true) with check(true);
create policy bbuk_website_photos on bike_buyer_private.photos
 for all to bbuk_website_app using(true) with check(true);
create policy bbuk_website_drafts on bike_buyer_private.drafts
 for all to bbuk_website_app using(true) with check(true);
commit;
