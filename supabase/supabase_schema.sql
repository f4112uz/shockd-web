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
