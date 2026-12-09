-- Create referrals table for XC Global Referral Programme submissions
create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_name text not null,
  referrer_email text not null,
  referrer_phone text not null,
  referrer_category text not null,
  bank_name text null,
  account_number text null,
  account_name text null,
  business_name text not null,
  contact_name text not null,
  contact_email text not null,
  contact_phone text not null,
  service_interest text not null,
  business_website text null,
  additional_context text null,
  confirmed_permission boolean not null default true,
  agreed_terms boolean not null default true,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists referrals_created_at_idx on public.referrals (created_at desc);
create index if not exists referrals_referrer_email_idx on public.referrals (referrer_email);
create index if not exists referrals_status_idx on public.referrals (status);

alter table public.referrals enable row level security;

drop policy if exists "Admins can view referrals" on public.referrals;
create policy "Admins can view referrals"
  on public.referrals
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.users u
      where u.id = auth.uid()
        and u.role = 'admin'
    )
  );

drop policy if exists "Admins can update referrals" on public.referrals;
create policy "Admins can update referrals"
  on public.referrals
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.users u
      where u.id = auth.uid()
        and u.role = 'admin'
    )
  )
  with check (
    exists (
      select 1
      from public.users u
      where u.id = auth.uid()
        and u.role = 'admin'
    )
  );
