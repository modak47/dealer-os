-- PREPARED ONLY. Never use pg_net for these requests: the inspected DealerOS
-- net request/response tables are PUBLIC-readable and would expose credentials.
-- Install only after the production app and private runtime have been verified.
-- This creates NEW inactive jobs; explicit activation is at the end of this file.
begin;
do $$begin
 if current_setting('bbuk.expected_project_ref',true) is distinct from 'ejtbbpiqwytcyvromalw'
  or not exists(select 1 from bike_buyer_private.project_identity where singleton and application='bikebuyer-uk-standalone' and project_ref='ejtbbpiqwytcyvromalw')
 then raise exception 'Verified DealerOS standalone identity required';end if;
 if not exists(select 1 from pg_extension where extname='pg_cron') then raise exception 'Existing pg_cron required';end if;
 if exists(select 1 from cron.job where jobname in ('bbuk_website_delivery_v1','bbuk_website_maintenance_v1','bbuk_website_retention_v1')) then raise exception 'Existing standalone schedules require inspection';end if;
 if exists(select 1 from pg_extension where extname='http') or to_regnamespace('bike_buyer_http') is not null then raise exception 'Inspect existing HTTP consumers before installing';end if;
 if not exists(select 1 from vault.secrets where name='bbuk_website_worker_auth') then raise exception 'Private standalone worker binding required';end if;
end $$;

create schema bike_buyer_http;
revoke all on schema bike_buyer_http from public,anon,authenticated,bbuk_website_app;
create extension http with schema bike_buyer_http;
do $$declare f record;begin
 for f in select p.oid::regprocedure as signature from pg_proc p join pg_depend d on d.objid=p.oid and d.classid='pg_proc'::regclass
  join pg_extension e on e.oid=d.refobjid and d.refclassid='pg_extension'::regclass where e.extname='http' and d.deptype='e' loop
  execute format('revoke all on function %s from public,anon,authenticated,bbuk_website_app',f.signature);
 end loop;
end $$;
-- Managed Supabase extension routines can remain supabase_admin-owned with
-- PUBLIC EXECUTE even when REVOKE reports success/warnings. The enforced
-- boundary is denied USAGE on this dedicated namespace; verify it explicitly.
do $$begin
 if has_schema_privilege('anon','bike_buyer_http','usage') or has_schema_privilege('authenticated','bike_buyer_http','usage') or has_schema_privilege('bbuk_website_app','bike_buyer_http','usage') then raise exception 'Private HTTP namespace access required';end if;
end $$;

create table bike_buyer_private.scheduler_configuration(
 singleton boolean primary key default true check(singleton),
 website_origin text not null check(website_origin ~ '^https://[a-z0-9]([a-z0-9-]*[a-z0-9])?[.]vercel[.]app$'),
 delivery_enabled boolean not null default false,maintenance_enabled boolean not null default false,retention_enabled boolean not null default false
);
insert into bike_buyer_private.scheduler_configuration(singleton,website_origin)
 select true,deployment_origin from bike_buyer_private.project_identity where singleton;
alter table bike_buyer_private.scheduler_configuration enable row level security;
revoke all on bike_buyer_private.scheduler_configuration from public,anon,authenticated,bbuk_website_app;

create function bike_buyer_private.run_website_job(job_kind text) returns integer
language plpgsql security invoker set search_path=pg_catalog as $$
begin raise exception 'Signed transport required; apply 004 before activation';end $$;
revoke all on function bike_buyer_private.run_website_job(text) from public,anon,authenticated,bbuk_website_app;

select cron.schedule('bbuk_website_delivery_v1','*/5 * * * *',$$select bike_buyer_private.run_website_job('delivery');$$);
select cron.schedule('bbuk_website_maintenance_v1','*/5 * * * *',$$select bike_buyer_private.run_website_job('maintenance');$$);
select cron.schedule('bbuk_website_retention_v1','23 3 * * *',$$select bike_buyer_private.run_website_job('retention');$$);
select cron.alter_job(job_id:=jobid,active:=false) from cron.job where jobname in ('bbuk_website_delivery_v1','bbuk_website_maintenance_v1','bbuk_website_retention_v1');
commit;

-- Only after 004 signed transport + native authenticated roundtrip + worker/photo/retention checks:
-- begin;
-- update bike_buyer_private.scheduler_configuration set delivery_enabled=true,maintenance_enabled=true,retention_enabled=true where singleton;
-- select cron.alter_job(job_id:=jobid,active:=true) from cron.job where jobname in ('bbuk_website_delivery_v1','bbuk_website_maintenance_v1','bbuk_website_retention_v1');
-- commit;
-- These jobs call ONLY the immutable new Vercel production address, even after
-- later DNS cutover. No existing public website/CMS/MotorGeeks job is altered.
