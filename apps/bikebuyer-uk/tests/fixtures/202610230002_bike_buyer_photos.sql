-- Private, bounded customer photographs in the existing durable website store.
-- No anonymous/authenticated grants and no filesystem/serverless persistence.
create table if not exists bike_buyer_private.photo_sessions (
 owner_hash text primary key check(length(owner_hash)=64), created_at timestamptz not null default now()
);
create table if not exists bike_buyer_private.photos (
 id uuid primary key, owner_hash text not null references bike_buyer_private.photo_sessions(owner_hash),
 read_hash text not null check(length(read_hash)=64), bytes bytea not null check(octet_length(bytes) between 1 and 4194304),
 width integer not null check(width between 100 and 2048), height integer not null check(height between 100 and 2048),
 submission_id text references bike_buyer_private.outbox(id), created_at timestamptz not null default now(),
 expires_at timestamptz default now()+interval '24 hours'
);
create index if not exists bbuk_photos_owner on bike_buyer_private.photos(owner_hash);
create index if not exists bbuk_photos_cleanup on bike_buyer_private.photos(expires_at);
alter table bike_buyer_private.photos enable row level security;
alter table bike_buyer_private.photo_sessions enable row level security;
revoke all on bike_buyer_private.photos,bike_buyer_private.photo_sessions from public;
-- Explicitly remove named browser-role defaults as well as PUBLIC access.
do $$declare browser_role text;begin
 foreach browser_role in array array['anon','authenticated'] loop
  if exists(select 1 from pg_roles where rolname=browser_role) then
   execute format('revoke all on schema bike_buyer_private from %I',browser_role);
   execute format('revoke all on bike_buyer_private.photos,bike_buyer_private.photo_sessions from %I',browser_role);
  end if;
 end loop;
end $$;
