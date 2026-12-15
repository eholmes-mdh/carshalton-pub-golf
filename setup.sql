-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Only signed-in players can read or change anything. Sign-ups are turned off in the dashboard,
-- so the only accounts are the four you create.

create table if not exists public.kv (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.kv enable row level security;
grant select, insert, update, delete on public.kv to authenticated;
create policy "players read"   on public.kv for select to authenticated using (true);
create policy "players insert" on public.kv for insert to authenticated with check (true);
create policy "players update" on public.kv for update to authenticated using (true) with check (true);
create policy "players delete" on public.kv for delete to authenticated using (true);
alter publication supabase_realtime add table public.kv;

-- Private photo bucket: photos are only visible to signed-in players.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 10485760, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public = false;
create policy "players view photos"   on storage.objects for select to authenticated using (bucket_id = 'photos');
create policy "players upload photos" on storage.objects for insert to authenticated with check (bucket_id = 'photos');
