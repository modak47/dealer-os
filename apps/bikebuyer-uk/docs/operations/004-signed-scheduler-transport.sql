-- Apply after 003, while ALL THREE NEW jobs/config flags remain inactive.
-- pgsql-http 1.6 follows redirects for every method except HEAD and does not
-- support the newer curlopt GUCs. Therefore never transmit the reusable worker
-- key. POST requests carry a short-lived HMAC bound to method/target/time/nonce.
-- The app consumes its nonce atomically and signs the exact response bytes.
begin;
do $$begin
 if current_setting('bbuk.expected_project_ref',true) is distinct from 'ejtbbpiqwytcyvromalw'
  or not exists(select 1 from bike_buyer_private.project_identity where singleton and application='bikebuyer-uk-standalone' and project_ref='ejtbbpiqwytcyvromalw') then raise exception 'Verified DealerOS standalone identity required';end if;
 if exists(select 1 from cron.job where jobname in ('bbuk_website_delivery_v1','bbuk_website_maintenance_v1','bbuk_website_retention_v1') and active)
  or exists(select 1 from bike_buyer_private.scheduler_configuration where delivery_enabled or maintenance_enabled or retention_enabled) then raise exception 'Keep standalone jobs inactive during transport replacement';end if;
 if not exists(select 1 from pg_extension e join pg_namespace n on n.oid=e.extnamespace where e.extname='http' and n.nspname='bike_buyer_http') then raise exception 'Private HTTP extension required';end if;
 if to_regprocedure('extensions.hmac(bytea,bytea,text)') is null or to_regprocedure('extensions.digest(bytea,text)') is null then raise exception 'Existing pgcrypto required';end if;
 if has_schema_privilege('anon','bike_buyer_http','usage') or has_schema_privilege('authenticated','bike_buyer_http','usage') or has_schema_privilege('bbuk_website_app','bike_buyer_http','usage') then raise exception 'HTTP namespace must remain private';end if;
end $$;

create or replace function bike_buyer_private.run_website_job(job_kind text) returns integer
language plpgsql security invoker set search_path=pg_catalog as $$
declare cfg bike_buyer_private.scheduler_configuration;worker_secret text;response record;payload jsonb;target_value text;
 timestamp_value text;nonce_value text;request_signature text;response_signature text;ack_value text;ack_count integer;
begin
 if job_kind not in ('delivery','maintenance','retention') then raise exception 'Invalid standalone job';end if;
 if not pg_try_advisory_xact_lock(hashtextextended('bbuk-website-job:'||job_kind,0)) then return 0;end if;
 select * into cfg from bike_buyer_private.scheduler_configuration where singleton;
 if not ((job_kind='delivery' and cfg.delivery_enabled) or (job_kind='maintenance' and cfg.maintenance_enabled) or (job_kind='retention' and cfg.retention_enabled)) then return 0;end if;
 select decrypted_secret into worker_secret from vault.decrypted_secrets where name='bbuk_website_worker_auth';
 if worker_secret is null or length(worker_secret)<32 then raise exception 'Standalone worker binding unavailable';end if;
 -- Current custom-domain settings never alter this permanent audience.
 target_value:=cfg.website_origin||'/api/bike-buyer/'||job_kind||'/';
 timestamp_value:=floor(extract(epoch from clock_timestamp()))::bigint::text;
 nonce_value:=gen_random_uuid()::text;
 request_signature:=encode(extensions.hmac(convert_to('BBUK-WORKER-V1'||chr(10)||'POST'||chr(10)||target_value||chr(10)||timestamp_value||chr(10)||nonce_value,'UTF8'),convert_to(worker_secret,'UTF8'),'sha256'),'hex');
 begin
  -- These are the supported 1.6 APIs, unlike http.curlopt_* custom settings.
  perform bike_buyer_http.http_reset_curlopt();
  perform set_config('http.timeout_msec','100000',true);
  if not bike_buyer_http.http_set_curlopt('CURLOPT_TIMEOUT_MS','100000')
   or not bike_buyer_http.http_set_curlopt('CURLOPT_CONNECTTIMEOUT','10')
   or not bike_buyer_http.http_set_curlopt('CURLOPT_SSL_VERIFYPEER','1')
   or not bike_buyer_http.http_set_curlopt('CURLOPT_SSL_VERIFYHOST','2') then raise exception 'Private HTTP configuration unavailable';end if;
  select * into response from bike_buyer_http.http(row('POST'::bike_buyer_http.http_method,target_value,
   array[row('Authorization','BBUK-HMAC-SHA256 '||request_signature),row('X-BBUK-Worker-Time',timestamp_value),row('X-BBUK-Worker-Nonce',nonce_value)]::bike_buyer_http.http_header[],'application/json','{}')::bike_buyer_http.http_request);
  perform bike_buyer_http.http_reset_curlopt();
  select min(h.value),count(*)::integer into ack_value,ack_count from unnest(response.headers) h where lower(h.field)='x-bbuk-worker-ack';
  response_signature:=encode(extensions.hmac(convert_to('BBUK-WORKER-ACK-V1'||chr(10)||'POST'||chr(10)||target_value||chr(10)||timestamp_value||chr(10)||nonce_value||chr(10)||response.status::text||chr(10)||encode(extensions.digest(convert_to(coalesce(response.content,''),'UTF8'),'sha256'),'hex'),'UTF8'),convert_to(worker_secret,'UTF8'),'sha256'),'hex');
  if ack_count<>1 or ack_value is null or ack_value<>response_signature then raise exception 'Untrusted standalone acknowledgement';end if;
  payload:=response.content::jsonb;
  if response.status<>200 or jsonb_typeof(payload) is distinct from 'object' then raise exception 'Unacknowledged standalone worker';end if;
  if job_kind='delivery' and (not(payload?'result') or jsonb_typeof(payload->'summary') is distinct from 'array') then raise exception 'Invalid standalone delivery response';end if;
  if job_kind='delivery' then
   -- Production photo retention is configured. A signed HTTP 200 must not hide
   -- failed/skipped staging or DealerOS photo cleanup after durable processing.
   if payload->>'photo_cleanup' is distinct from 'ok' or payload->>'dealer_photo_cleanup' is distinct from 'ok' then raise exception 'Standalone photo cleanup incomplete';end if;
   if payload->'result'<>'null'::jsonb and (jsonb_typeof(payload->'result') is distinct from 'object' or coalesce(payload#>>'{result,state}','') not in ('pending','failed','delivered') or coalesce(payload#>>'{result,id}','')='') then raise exception 'Invalid standalone delivery result';end if;
   if jsonb_array_length(payload->'summary')>4 or exists(select 1 from jsonb_array_elements(payload->'summary') as entry(value)
    where jsonb_typeof(value) is distinct from 'object' or coalesce(value->>'state','') not in ('pending','processing','delivered','failed')
     or jsonb_typeof(value->'count') is distinct from 'number' or coalesce(value->>'count','')!~'^[0-9]+$') then raise exception 'Invalid standalone delivery summary';end if;
  end if;
  if job_kind='maintenance' and (jsonb_typeof(payload->'expiredDraftsRemoved') is distinct from 'number' or jsonb_typeof(payload->'expiredPhotosRemoved') is distinct from 'number') then raise exception 'Invalid standalone maintenance response';end if;
  if job_kind='retention' and jsonb_typeof(payload->'redacted') is distinct from 'number' then raise exception 'Invalid standalone retention response';end if;
  return response.status;
 exception when others then
  begin perform bike_buyer_http.http_reset_curlopt();exception when others then null;end;
  -- Raw transport errors/bodies/headers are never copied into database history.
  raise exception 'Standalone BikeBuyer worker unavailable';
 end;
end $$;
revoke all on function bike_buyer_private.run_website_job(text) from public,anon,authenticated,bbuk_website_app;
commit;

-- Activate ONLY after the deployed app verifies signed requests and emits the
-- matching acknowledgement, and a native SQL call verifies the full roundtrip.
-- Manual Bearer authentication remains supported for operator-only Node fetches
-- with redirect:'error'; cron never transmits that reusable credential.
