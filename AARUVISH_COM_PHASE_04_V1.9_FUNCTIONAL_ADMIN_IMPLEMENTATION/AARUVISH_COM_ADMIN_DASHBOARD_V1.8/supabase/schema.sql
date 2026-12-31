-- AARUVISH central records schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.enquiries (
 id uuid primary key default gen_random_uuid(), reference text unique not null,
 initiative_id text not null check (initiative_id in ('soil-to-soul','mushroom-mantra','harvest-to-heritage','wisdom-to-wings','earth-to-essence')),
 initiative_name text, item text not null, name text not null, phone text not null, email text,
 delivery_address text, pack text, quantity numeric not null default 1 check(quantity>0), unit text,
 mode text, customer_type text, note text, status text not null default 'quotation_requested',
 approved_total_paise integer, approved_delivery_paise integer,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.payments (
 id uuid primary key default gen_random_uuid(), enquiry_id uuid not null references public.enquiries(id),
 provider text not null default 'razorpay', provider_order_id text unique, provider_payment_id text,
 amount_paise integer not null, currency text not null default 'INR', status text not null default 'created',
 verified_at timestamptz, created_at timestamptz not null default now()
);
-- Do not expose tables directly to anon/authenticated clients. All access goes through the server using service role.
alter table public.enquiries enable row level security;
alter table public.payments enable row level security;
revoke all on public.enquiries from anon, authenticated;
revoke all on public.payments from anon, authenticated;
