-- Optional cloud sync foundation. No change to local-only browsing.
begin;
create table public.passport_entries (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  place_key text not null check (length(place_key) between 1 and 150),
  kind text not null check (kind in ('saved', 'visited')),
  created_at timestamptz not null default now(),
  primary key (user_id, place_key, kind)
);
alter table public.passport_entries enable row level security;
revoke all on public.passport_entries from public, anon, authenticated;
grant select, delete on public.passport_entries to authenticated;
grant insert (place_key, kind) on public.passport_entries to authenticated;
create policy read_own on public.passport_entries for select to authenticated
  using ((select auth.uid()) = user_id);
create policy add_own on public.passport_entries for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy remove_own on public.passport_entries for delete to authenticated
  using ((select auth.uid()) = user_id);
commit;
