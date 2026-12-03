-- PREPARED ONLY. A bounded allowance for the existing DealerOS BikeBuyer prefix.
-- No API deployment, authentication, ownership, image limits or retention change.
-- Independently verify project ejtbbpiqwytcyvromalw, then set these operator
-- markers in the same SQL execution before this script:
--   bbuk.expected_project_ref = ejtbbpiqwytcyvromalw
--   bbuk.receiver_photo_budget_mib = 200 (proposed; owner chooses 50..200)
-- This is a soft byte allowance, not an allocation or a hosting plan upgrade.
-- Source-app staging allowance/preflight must be adjusted separately if approved.
begin;

do $guard$
declare fn oid; expected_owner oid; budget_text text;
begin
 if current_database()<>'postgres' or current_user<>'postgres'
  or current_setting('bbuk.expected_project_ref',true) is distinct from 'ejtbbpiqwytcyvromalw'
  or not exists(select 1 from bike_buyer_private.project_identity where singleton
   and application='bikebuyer-uk-standalone' and project_ref='ejtbbpiqwytcyvromalw' and schema_version=1)
 then raise exception 'Verified DealerOS standalone target is required'; end if;
 budget_text:=current_setting('bbuk.receiver_photo_budget_mib',true);
 if coalesce(budget_text,'') !~ '^[0-9]{2,3}$' then raise exception 'Explicit bounded BikeBuyer photo allowance is required'; end if;
 if budget_text::integer not between 50 and 200 then raise exception 'BikeBuyer photo allowance must be between 50 and 200 MiB'; end if;
 if to_regclass('public.bikebuyeruk_photo_capacity') is not null then raise exception 'Existing BikeBuyer photo allowance requires inspection'; end if;
 fn:=to_regprocedure('public.bbuk_photo_transfer(bigint,text,text,jsonb)');
 select oid into expected_owner from pg_roles where rolname=current_user;
 if fn is null or not exists(select 1 from pg_proc p where p.oid=fn and p.proowner=expected_owner and not p.prosecdef
  and md5(replace(btrim(p.prosrc,E' \t\r\n'),E'\r\n',E'\n'))='3a3fa31a2fb5eaad4e06edc912dd40fc')
 then raise exception 'Existing BikeBuyer receiver definition differs from the read-only reviewed source'; end if;
 if not has_function_privilege('service_role',fn,'EXECUTE') or exists(
  select 1 from pg_proc p cross join lateral aclexplode(coalesce(p.proacl,acldefault('f',p.proowner))) a
  where p.oid=fn and a.privilege_type='EXECUTE'
   and a.grantee not in (expected_owner,(select oid from pg_roles where rolname='service_role'))
 ) then raise exception 'Existing BikeBuyer receiver execution scope differs'; end if;
end $guard$;

create table public.bikebuyeruk_photo_capacity(
 singleton boolean primary key default true check(singleton),
 budget_bytes bigint not null check(budget_bytes between 52428800 and 209715200)
);
insert into public.bikebuyeruk_photo_capacity values(true,current_setting('bbuk.receiver_photo_budget_mib')::bigint*1048576);
alter table public.bikebuyeruk_photo_capacity enable row level security;
revoke all on public.bikebuyeruk_photo_capacity from public,anon,authenticated,service_role,bbuk_website_app;
grant select on public.bikebuyeruk_photo_capacity to service_role;
create policy bikebuyeruk_photo_capacity_server_read on public.bikebuyeruk_photo_capacity
 for select to service_role using(singleton);

-- Preserve the exact existing function, owner, ACL and all other checks. Only
-- replace its fixed allowance with an owner-controlled, bounded configuration.
-- A missing config row becomes zero allowance and fails closed for new batches.
do $replace$
declare original text; revised text; needle text:=' > 52428800 then';
begin
 select pg_get_functiondef('public.bbuk_photo_transfer(bigint,text,text,jsonb)'::regprocedure) into original;
 if (length(original)-length(replace(original,needle,'')))/length(needle)<>1
 then raise exception 'Expected single BikeBuyer allowance expression is missing'; end if;
 revised:=replace(original,needle,' > coalesce((select budget_bytes from public.bikebuyeruk_photo_capacity where singleton),0) then');
 execute revised;
end $replace$;
commit;

-- Future changes within the approved 50..200 MiB range require only an owner
-- UPDATE of this one row; service_role/runtime/browser roles cannot modify it.
-- To restore the earlier allowance without deleting configuration or records,
-- the owner can set budget_bytes=52428800 on the singleton row.
-- Never change the table bounds, ownership/auth checks, existing batch manifests,
-- other storage prefixes or 30-day expiry to make a quota error disappear.
