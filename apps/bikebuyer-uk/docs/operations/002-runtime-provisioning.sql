-- PREPARED ONLY. Creates an owner-only provisioning function, not credentials.
-- Run after 001-private-store.sql on the verified DealerOS project only.
-- Invoke provision_website_runtime() explicitly after reviewing the selected
-- DealerOS pooler host. No value is returned or written to migration output.
begin;
do $$begin
 if current_setting('bbuk.expected_project_ref',true) is distinct from 'ejtbbpiqwytcyvromalw'
  or not exists(select 1 from bike_buyer_private.project_identity where singleton and application='bikebuyer-uk-standalone' and project_ref='ejtbbpiqwytcyvromalw' and schema_version=1)
 then raise exception 'Verified DealerOS standalone identity required';end if;
 if to_regclass('vault.secrets') is null or to_regclass('vault.decrypted_secrets') is null then raise exception 'Existing private Vault required';end if;
 if has_table_privilege('bbuk_website_app','vault.decrypted_secrets','select') then raise exception 'Runtime must not read Vault';end if;
end $$;

create function bike_buyer_private.provision_website_runtime(p_pooler_host text default null,p_pooler_port integer default 5432)
returns jsonb language plpgsql security invoker set search_path=pg_catalog as $$
declare password_value text;worker_value text;rate_value text;database_url text;runtime_user text;target_host text;
begin
 if current_setting('bbuk.expected_project_ref',true) is distinct from 'ejtbbpiqwytcyvromalw'
  or not exists(select 1 from bike_buyer_private.project_identity where singleton and application='bikebuyer-uk-standalone' and project_ref='ejtbbpiqwytcyvromalw')
 then raise exception 'Verified DealerOS standalone identity required';end if;
 if p_pooler_host is not null and (p_pooler_host !~ '^aws-[0-9]+-[a-z]+-[a-z]+-[0-9]+[.]pooler[.]supabase[.]com$' or p_pooler_port not in (5432,6543)) then raise exception 'Use the verified DealerOS Supabase pooler host';end if;
 if exists(select 1 from vault.secrets where name in ('bbuk_website_runtime_database_url','bbuk_website_worker_auth','bbuk_website_rate_secret')) then raise exception 'Existing standalone bindings require inspection; credentials will not be rotated';end if;
 if not exists(select 1 from pg_roles r where r.rolname='bbuk_website_app' and not r.rolsuper and not r.rolbypassrls and not r.rolcreaterole and not r.rolcreatedb and not r.rolinherit and not exists(select 1 from pg_auth_members m where m.member=r.oid)) then raise exception 'Restricted runtime role required';end if;
 -- Each value has two independently generated UUIDs (244 random bits).
 -- Generation happens only on this explicit call, inside the transaction.
 password_value:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
 worker_value:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
 rate_value:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
 target_host:=coalesce(p_pooler_host,'db.ejtbbpiqwytcyvromalw.supabase.co');
 runtime_user:='bbuk_website_app'||case when p_pooler_host is null then '' else '.ejtbbpiqwytcyvromalw' end;
 database_url:='postgresql://'||runtime_user||':'||password_value||'@'||target_host||':'||case when p_pooler_host is null then '5432' else p_pooler_port::text end||'/postgres?sslmode=verify-full';
 execute format('alter role bbuk_website_app password %L',password_value);
 perform vault.create_secret(database_url,'bbuk_website_runtime_database_url','Standalone BikeBuyer scoped runtime connection');
 perform vault.create_secret(worker_value,'bbuk_website_worker_auth','Standalone BikeBuyer delivery and maintenance authentication');
 perform vault.create_secret(rate_value,'bbuk_website_rate_secret','Standalone BikeBuyer private client-rate digest');
 return jsonb_build_object('configured',true,'role','bbuk_website_app','project_ref','ejtbbpiqwytcyvromalw','database_url_secret','bbuk_website_runtime_database_url','worker_secret','bbuk_website_worker_auth','rate_secret','bbuk_website_rate_secret');
end $$;
revoke all on function bike_buyer_private.provision_website_runtime(text,integer) from public,anon,authenticated,bbuk_website_app;
commit;

-- Explicit owner invocation, in a transaction with the verified marker:
-- select bike_buyer_private.provision_website_runtime('<verified DealerOS pooler host>',5432);
-- Read Vault values only into the secure environment-transfer process; never
-- select decrypted values into a human-visible SQL/CLI result. Bind:
--   bbuk_website_runtime_database_url -> BBUK_LEADS_DATABASE_URL
--   bbuk_website_worker_auth -> BBUK_LEADS_WORKER_SECRET
--   bbuk_website_rate_secret -> BBUK_LEADS_RATE_SECRET
-- The existing privately supplied BIKEBUYERUK_LEADS_API_KEY stays separate.
-- Drop this owner-only helper after verified binding if no longer needed:
-- drop function bike_buyer_private.provision_website_runtime(text,integer);
