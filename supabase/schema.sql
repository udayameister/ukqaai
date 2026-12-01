-- =====================================================================
--  UKQAAI Technologies — Internship registrations database (Supabase)
--  Run once in Supabase → SQL Editor → New query → Run.
--  Safe to run again: it only creates what is missing.
-- =====================================================================

-- ---------- Admins: who may sign in to www.ukqaai.com/admin ----------
create table if not exists public.admins (
  email      text primary key check (email = lower(email)),
  added_at   timestamptz not null default now()
);

insert into public.admins (email) values ('info@ukqaai.com')
on conflict (email) do nothing;

-- True when the signed-in user's email is in public.admins.
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ---------- Applications ----------
do $$ begin
  create type public.application_status as enum
    ('new', 'shortlisted', 'interview', 'selected', 'rejected', 'withdrawn');
exception when duplicate_object then null; end $$;

create table if not exists public.internship_applications (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  job_slug         text not null check (char_length(job_slug) between 2 and 80),
  full_name        text not null check (char_length(full_name) between 2 and 100),
  email            text not null check (char_length(email) <= 200 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  phone            text not null check (char_length(phone) between 8 and 20),
  city             text check (char_length(city) <= 100),
  college          text not null check (char_length(college) between 3 and 150),
  university       text check (char_length(university) <= 150),
  degree           text not null check (char_length(degree) <= 60),
  branch           text not null check (char_length(branch) between 2 and 100),
  year_of_study    text not null check (char_length(year_of_study) <= 60),
  graduation_year  int  not null check (graduation_year between 2020 and 2040),
  cgpa             text check (char_length(cgpa) <= 20),
  track            text not null check (char_length(track) <= 120),
  duration         text not null check (char_length(duration) <= 30),
  start_month      text not null check (char_length(start_month) <= 40),
  resume_path      text check (char_length(resume_path) <= 300),
  resume_url       text check (char_length(resume_url) <= 500),
  portfolio_url    text check (char_length(portfolio_url) <= 300),
  skills           text check (char_length(skills) <= 300),
  motivation       text not null check (char_length(motivation) between 50 and 3000),
  consent          boolean not null check (consent),
  -- admin-only fields
  status           public.application_status not null default 'new',
  admin_notes      text check (char_length(admin_notes) <= 5000),
  updated_at       timestamptz,
  updated_by       text,
  constraint resume_given check (resume_path is not null or resume_url is not null)
);

create index if not exists internship_applications_created_idx on public.internship_applications (created_at desc);
create index if not exists internship_applications_status_idx  on public.internship_applications (status);

-- Public submissions can never set admin fields.
create or replace function public.internship_applications_guard()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' and not public.is_admin() then
    new.status := 'new';
    new.admin_notes := null;
    new.updated_at := null;
    new.updated_by := null;
    new.created_at := now();
  elsif tg_op = 'UPDATE' then
    new.updated_at := now();
    new.updated_by := lower(coalesce(auth.jwt() ->> 'email', 'system'));
    new.created_at := old.created_at;
  end if;
  return new;
end $$;

drop trigger if exists internship_applications_guard on public.internship_applications;
create trigger internship_applications_guard
  before insert or update on public.internship_applications
  for each row execute function public.internship_applications_guard();

-- ---------- Row-level security ----------
alter table public.internship_applications enable row level security;
alter table public.admins enable row level security;

drop policy if exists "Anyone can apply" on public.internship_applications;
create policy "Anyone can apply" on public.internship_applications
  for insert to anon, authenticated with check (true);

drop policy if exists "Admins read applications" on public.internship_applications;
create policy "Admins read applications" on public.internship_applications
  for select to authenticated using (public.is_admin());

drop policy if exists "Admins update applications" on public.internship_applications;
create policy "Admins update applications" on public.internship_applications
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins delete applications" on public.internship_applications;
create policy "Admins delete applications" on public.internship_applications
  for delete to authenticated using (public.is_admin());

drop policy if exists "Admins read admins" on public.admins;
create policy "Admins read admins" on public.admins
  for select to authenticated using (public.is_admin());

-- Column privileges: the public may insert applicant fields only.
revoke all on public.internship_applications from anon;
grant insert (id, job_slug, full_name, email, phone, city, college, university, degree, branch,
              year_of_study, graduation_year, cgpa, track, duration, start_month, resume_path,
              resume_url, portfolio_url, skills, motivation, consent)
  on public.internship_applications to anon;
grant select, insert, update, delete on public.internship_applications to authenticated;
revoke all on public.admins from anon;
grant select on public.admins to authenticated;

-- ---------- Resume storage (private bucket, PDF only, 5 MB max) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resumes', 'resumes', false, 5242880, array['application/pdf'])
on conflict (id) do update
  set public = false, file_size_limit = 5242880, allowed_mime_types = array['application/pdf'];

drop policy if exists "Applicants upload resumes" on storage.objects;
create policy "Applicants upload resumes" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'resumes' and lower(storage.extension(name)) = 'pdf');

drop policy if exists "Admins read resumes" on storage.objects;
create policy "Admins read resumes" on storage.objects
  for select to authenticated using (bucket_id = 'resumes' and public.is_admin());

drop policy if exists "Admins delete resumes" on storage.objects;
create policy "Admins delete resumes" on storage.objects
  for delete to authenticated using (bucket_id = 'resumes' and public.is_admin());

-- The admin panel calls this to check access.
grant execute on function public.is_admin() to anon, authenticated;
