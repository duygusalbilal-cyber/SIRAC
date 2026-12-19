-- SİRÂC — Supabase veritabanı şeması (bulut hesabı ve yayın altyapısı için)
-- Supabase SQL Editor'da çalıştırın. Uygulama şu an bu verileri cihazda tutuyor; bağlantı bir sonraki aşamadır.

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null, role text not null default 'user' check (role in ('user','editor','scholar','admin')),
  created_at timestamptz default now()
);
create table if not exists categories (
  id text primary key, letter text, name text not null, description text, scene text, sort int default 0
);
create table if not exists topics (
  id text primary key, category_id text references categories on delete cascade,
  title text not null, subtitle text, summary text not null, lessons text[] default '{}',
  ayat text[] default '{}', sources text[] default '{}', scene text,
  status text not null default 'taslak' check (status in ('taslak','inceleme','onayli','red')),
  approved_by uuid references profiles, approval_note text, approved_at timestamptz,
  updated_at timestamptz default now()
);
create table if not exists videos (
  id uuid primary key default gen_random_uuid(), owner uuid references profiles on delete set null,
  topic_id text references topics on delete set null, title text not null, format text, width int, height int,
  duration real, storage_path text not null, thumb_path text, vtt text, script jsonb, ayat text[], sources text[],
  voice text, status text not null default 'taslak' check (status in ('taslak','inceleme','onayli','red')),
  views int default 0, created_at timestamptz default now()
);
create table if not exists jobs (
  id uuid primary key default gen_random_uuid(), owner uuid references profiles, video_id uuid references videos,
  config jsonb, stage text, stages jsonb, status text default 'queued', error text, created_at timestamptz default now(), updated_at timestamptz default now()
);
create table if not exists questions (
  id uuid primary key default gen_random_uuid(), owner uuid references profiles on delete cascade,
  question text not null, mode text, answer text, sources jsonb, created_at timestamptz default now()
);
create table if not exists favorites (owner uuid references profiles on delete cascade, item text, created_at timestamptz default now(), primary key (owner,item));
create table if not exists watch_history (owner uuid references profiles on delete cascade, item text, position real, duration real, updated_at timestamptz default now(), primary key (owner,item));
create table if not exists playlists (id uuid primary key default gen_random_uuid(), owner uuid references profiles on delete cascade, name text not null, items text[] default '{}');
create table if not exists reports (id uuid primary key default gen_random_uuid(), reporter uuid references profiles, item text, reason text, details text, status text default 'acik', created_at timestamptz default now());
create table if not exists schedule (id uuid primary key default gen_random_uuid(), publish_date date not null, kind text not null, topic_id text references topics, status text default 'bekliyor', approved_by uuid references profiles);
create table if not exists notifications (id uuid primary key default gen_random_uuid(), owner uuid references profiles on delete cascade, message text, read boolean default false, created_at timestamptz default now());
create table if not exists api_usage (day date, kind text, amount numeric default 0, primary key (day, kind));

-- Satır düzeyi güvenlik
alter table profiles enable row level security; alter table videos enable row level security; alter table questions enable row level security;
alter table favorites enable row level security; alter table watch_history enable row level security; alter table playlists enable row level security;
alter table reports enable row level security; alter table notifications enable row level security; alter table topics enable row level security; alter table schedule enable row level security;
alter table categories enable row level security; alter table jobs enable row level security; alter table api_usage enable row level security;
-- api_usage: politika yok → yalnızca sunucu (service role) okuyup yazabilir

-- security definer: profiles politikası içinde çağrıldığında sonsuz döngüye girmesin
create or replace function is_staff() returns boolean language sql stable security definer set search_path = public as $$ select exists(select 1 from profiles where id = auth.uid() and role in ('editor','scholar','admin')) $$;

create policy "own profile" on profiles for all using (id = auth.uid()) with check (id = auth.uid() and role = 'user');
create policy "staff read profiles" on profiles for select using (is_staff());
create policy "public approved topics" on topics for select using (status = 'onayli' or is_staff());
create policy "staff edit topics" on topics for all using (is_staff()) with check (is_staff());
-- yalnız "scholar" veya "admin" rolü onaylı statüye geçirebilir
create policy "scholar approves" on topics as restrictive for update using (is_staff()) with check (status <> 'onayli' or exists(select 1 from profiles where id = auth.uid() and role in ('scholar','admin')));
create policy "videos visible" on videos for select using (status = 'onayli' or owner = auth.uid() or is_staff());
create policy "videos own write" on videos for insert with check (owner = auth.uid() and status in ('taslak','inceleme'));
create policy "videos own update" on videos for update using (owner = auth.uid() or is_staff()) with check (is_staff() or (owner = auth.uid() and status in ('taslak','inceleme')));
create policy "own questions" on questions for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy "own favs" on favorites for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy "own history" on watch_history for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy "own playlists" on playlists for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy "report insert" on reports for insert with check (reporter = auth.uid());
create policy "staff reports" on reports for all using (is_staff());
create policy "own notifs" on notifications for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy "schedule read" on schedule for select using (status = 'onayli' or is_staff());
create policy "schedule staff" on schedule for all using (is_staff()) with check (is_staff());
create policy "categories read" on categories for select using (true);
create policy "categories staff" on categories for all using (is_staff()) with check (is_staff());
create policy "own jobs read" on jobs for select using (owner = auth.uid() or is_staff());
create policy "own jobs insert" on jobs for insert with check (owner = auth.uid());
-- Depolama: 'videos' adlı özel bucket; yollar {uid}/{video_id}.mp4 biçiminde.
