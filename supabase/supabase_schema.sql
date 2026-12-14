-- ============================================================================
-- shockd.id - Final Hardened Production Schema & Row-Level Security (RLS)
-- Jalankan seluruh script ini di Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Tabel Profil & Role Admin
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_alias text not null default 'Member Anonim',
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'Tidak diizinkan mengubah role akun.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_role_escalation on public.profiles;
create trigger trg_prevent_role_escalation
  before update on public.profiles
  for each row execute function public.prevent_role_escalation();

create policy "User dapat melihat profil sendiri"
  on public.profiles for select
  using (auth.uid() = id);

create policy "User dapat memperbarui alias sendiri"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 2. Tabel Cerita Komunitas (Spill aja!) - submitter_email bersifat PRIVAT (tidak pernah diekspos ke API GET publik)
create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  submitter_email text not null,
  username text not null default '@anonim',
  role_alias text not null,
  category text not null,
  title text not null,
  body text not null,
  status text not null default 'approved' check (status in ('approved', 'pending_review', 'taken_down', 'rejected')),
  moderation_note text,
  likes_count int not null default 0,
  loves_count int not null default 0,
  laughs_count int not null default 0,
  hugs_count int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.stories enable row level security;

create policy "Hanya Admin bisa akses penuh tabel stories"
  on public.stories for all
  using (public.is_admin());

-- 3. Tabel Komentar Diskusi (Spill aja!)
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  story_id uuid not null references public.stories(id) on delete cascade,
  submitter_email text not null,
  author_alias text not null default 'Anonim',
  vibe_tag text not null default 'Strategi',
  body text not null,
  status text not null default 'approved' check (status in ('approved', 'pending_review', 'taken_down', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.comments enable row level security;

create policy "Hanya Admin bisa moderasi komentar"
  on public.comments for all
  using (public.is_admin());

-- 4. Tabel Loker Jalur Orang Dalem (Referral) - submitter_email bersifat PRIVAT
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  submitter_email text not null,
  title text not null,
  company text not null,
  dept text not null,
  location text not null,
  referrer_alias text not null,
  notes text not null,
  status text not null default 'approved' check (status in ('approved', 'pending_review', 'taken_down', 'rejected')),
  moderation_note text,
  created_at timestamptz not null default now()
);

alter table public.jobs enable row level security;

create policy "Hanya Admin bisa kurasi loker"
  on public.jobs for all
  using (public.is_admin());

-- 5. Tabel Bursa Talent Siap Kerja (0-Day Notice) - submitter_email bersifat PRIVAT
create table if not exists public.talents (
  id uuid primary key default gen_random_uuid(),
  submitter_email text not null,
  candidate_alias text not null,
  role_title text not null,
  dept text not null,
  work_pref text not null,
  skills text not null,
  bio text not null,
  status text not null default 'approved' check (status in ('approved', 'pending_review', 'taken_down', 'rejected')),
  moderation_note text,
  created_at timestamptz not null default now()
);

alter table public.talents enable row level security;

create policy "Hanya Admin bisa kurasi bursa talent"
  on public.talents for all
  using (public.is_admin());

-- 6. Tabel Waitlist (100% Tertutup dari Akses Baca Publik)
create table if not exists public.waitlist_leads (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  role_focus text not null,
  interest_area text not null default 'loker_talent',
  created_at timestamptz not null default now()
);

alter table public.waitlist_leads enable row level security;

create policy "Hanya Admin bisa melihat data waitlist"
  on public.waitlist_leads for select
  using (public.is_admin());

-- 7. Tabel Laporan Pelanggaran Guidelines (Proactive Community Report)
create table if not exists public.story_reports (
  id uuid primary key default gen_random_uuid(),
  story_id text not null,
  reason text not null,
  details text,
  status text not null default 'open' check (status in ('open', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

alter table public.story_reports enable row level security;

create policy "Hanya Admin bisa melihat dan memproses laporan"
  on public.story_reports for all
  using (public.is_admin());

-- 8. Rate Limiter Bersama (dipakai semua API POST lintas instance serverless Vercel)
-- Tidak ada policy: hanya service role (server) yang bisa mengakses.
create table if not exists public.rate_limits (
  key text primary key,
  count integer not null default 0,
  reset_at timestamptz not null
);

alter table public.rate_limits enable row level security;

create or replace function public.check_rate_limit(p_key text, p_max integer, p_window_seconds integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
  v_reset timestamptz;
begin
  insert into public.rate_limits as r (key, count, reset_at)
  values (p_key, 1, now() + make_interval(secs => p_window_seconds))
  on conflict (key) do update set
    count = case when r.reset_at <= now() then 1 else r.count + 1 end,
    reset_at = case when r.reset_at <= now() then now() + make_interval(secs => p_window_seconds) else r.reset_at end
  returning count, reset_at into v_count, v_reset;

  if random() < 0.01 then
    delete from public.rate_limits where reset_at < now() - interval '1 day';
  end if;

  if v_count > p_max then
    return greatest(1, ceil(extract(epoch from (v_reset - now())))::integer);
  end if;
  return 0;
end;
$$;

revoke all on function public.check_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.check_rate_limit(text, integer, integer) to service_role;

-- 9. Pesan Formulir Hubungi Kami (100% Tertutup dari Akses Publik)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text not null,
  topic text not null default 'umum' check (topic in ('umum', 'masukan', 'laporan', 'hapus_data', 'kemitraan', 'lainnya')),
  message text not null,
  status text not null default 'open' check (status in ('open', 'replied', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

create policy "Hanya Admin bisa membaca dan memproses pesan kontak"
  on public.contact_messages for all
  using (public.is_admin());

-- 10. Target laporan (cerita / loker / talent)
alter table public.story_reports
  add column if not exists target_type text not null default 'story'
  check (target_type in ('story', 'job', 'talent'));

-- 11. Reaksi emoji cerita (atomik, hanya untuk cerita berstatus approved)
create or replace function public.react_to_story(p_story uuid, p_emoji text, p_delta integer)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  d integer := case when p_delta > 0 then 1 else -1 end;
  r public.stories%rowtype;
begin
  if p_emoji not in ('like', 'love', 'laugh', 'hug') then
    raise exception 'invalid emoji';
  end if;
  update public.stories set
    likes_count  = case when p_emoji = 'like'  then greatest(0, likes_count + d)  else likes_count end,
    loves_count  = case when p_emoji = 'love'  then greatest(0, loves_count + d)  else loves_count end,
    laughs_count = case when p_emoji = 'laugh' then greatest(0, laughs_count + d) else laughs_count end,
    hugs_count   = case when p_emoji = 'hug'   then greatest(0, hugs_count + d)   else hugs_count end
  where id = p_story and status = 'approved'
  returning * into r;
  if not found then
    return null;
  end if;
  return json_build_object('like', r.likes_count, 'love', r.loves_count, 'laugh', r.laughs_count, 'hug', r.hugs_count);
end;
$$;

revoke all on function public.react_to_story(uuid, text, integer) from public, anon, authenticated;
grant execute on function public.react_to_story(uuid, text, integer) to service_role;

-- 12. Voting fitur waitlist
create table if not exists public.feature_votes (
  feature text primary key check (feature in ('loker', 'talent')),
  votes integer not null default 0
);
alter table public.feature_votes enable row level security;
insert into public.feature_votes (feature, votes) values ('loker', 0), ('talent', 0) on conflict do nothing;

create or replace function public.vote_feature(p_feature text)
returns integer
language sql
security definer
set search_path = public
as $$
  update public.feature_votes set votes = votes + 1 where feature = p_feature returning votes;
$$;

revoke all on function public.vote_feature(text) from public, anon, authenticated;
grant execute on function public.vote_feature(text) to service_role;

-- 13. Laporan juga bisa menargetkan komentar
alter table public.story_reports drop constraint if exists story_reports_target_type_check;
alter table public.story_reports
  add constraint story_reports_target_type_check check (target_type in ('story', 'job', 'talent', 'comment'));
create index if not exists comments_story_id_idx on public.comments (story_id, created_at);

-- 14. Fungsi trigger tidak perlu bisa dipanggil lewat RPC publik
revoke execute on function public.prevent_role_escalation() from public, anon, authenticated;

-- 15. Notifikasi untuk penulis cerita (balasan & emoji). Hanya service role (server) yang bisa mengakses.
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_email text not null,
  story_id uuid not null references public.stories(id) on delete cascade,
  kind text not null check (kind in ('reply', 'reaction')),
  emoji text check (emoji is null or emoji in ('like', 'love', 'laugh', 'hug')),
  actor_alias text,
  snippet text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.notifications enable row level security;
create index if not exists notifications_recipient_idx on public.notifications (recipient_email, created_at desc);
create index if not exists notifications_story_idx on public.notifications (story_id);
revoke all on table public.notifications from anon, authenticated;
