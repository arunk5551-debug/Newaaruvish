-- AARUVISH.COM V2.0 central data model.
-- Apply in a fresh Supabase project after reviewing access policies.
create extension if not exists pgcrypto;

create table if not exists public.enquiries (
 id uuid primary key default gen_random_uuid(), reference text unique not null,
 initiative_id text not null check (initiative_id in ('soil-to-soul','mushroom-mantra','harvest-to-heritage','wisdom-to-wings','earth-to-essence')),
 initiative_name text, item text not null, name text not null, phone text not null, email text,
 delivery_address text, pack text, quantity numeric not null default 1 check(quantity>0),
 unit text, mode text, customer_type text, note text, status text not null default 'quotation_requested',
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(), name text not null, initiative_id text not null,
 category text, description text, sku text unique, pack_size text, price_paise integer check(price_paise is null or price_paise>=0),
 stock_quantity numeric, availability text not null default 'To be confirmed',
 image_reference text, is_active boolean not null default true,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.programmes (
 id uuid primary key default gen_random_uuid(), name text not null, description text,
 fee_paise integer check(fee_paise is null or fee_paise>=0), fee_label text,
 teaching_mode text, schedule text, duration text, seats integer,
 admissions_status text not null default 'Enquiry', is_active boolean not null default true,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.registrations (
 id uuid primary key default gen_random_uuid(), reference text unique not null,
 student_name text not null, phone text not null, programme_id uuid references public.programmes(id),
 class_board text, notes text, status text not null default 'New',
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.quotations (
 id uuid primary key default gen_random_uuid(), reference text unique not null,
 enquiry_id uuid not null references public.enquiries(id), status text not null default 'draft'
 check(status in ('draft','sent','accepted','rejected','expired')),
 subtotal_paise integer not null check(subtotal_paise>=0),
 delivery_paise integer not null default 0 check(delivery_paise>=0),
 discount_paise integer not null default 0 check(discount_paise>=0),
 total_paise integer not null check(total_paise>=0), valid_until date, notes text,
 accepted_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.quotation_items (
 id uuid primary key default gen_random_uuid(), quotation_id uuid not null references public.quotations(id) on delete cascade,
 product_id uuid references public.products(id), description text not null,
 quantity numeric not null check(quantity>0), unit text, unit_price_paise integer not null check(unit_price_paise>=0),
 line_total_paise integer not null check(line_total_paise>=0)
);
create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(), reference text unique not null,
 quotation_id uuid not null unique references public.quotations(id), status text not null default 'confirmed',
 payment_status text not null default 'pending', packing_notes text, packed_at timestamptz,
 dispatched_at timestamptz, delivered_at timestamptz, admin_notes text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.payments (
 id uuid primary key default gen_random_uuid(), order_id uuid references public.orders(id),
 quotation_id uuid references public.quotations(id), provider text not null default 'razorpay',
 provider_order_id text unique, provider_payment_id text unique, amount_paise integer not null,
 currency text not null default 'INR', method text, status text not null default 'created',
 verified_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.payment_refunds (
 id uuid primary key default gen_random_uuid(), payment_id uuid not null references public.payments(id),
 provider_refund_id text unique, amount_paise integer not null check(amount_paise>0),
 status text not null default 'pending', reason text, created_at timestamptz not null default now()
);
create table if not exists public.shipments (
 id uuid primary key default gen_random_uuid(), order_id uuid not null unique references public.orders(id),
 carrier text not null default 'Delhivery', booking_reference text, awb text,
 tracking_url text, shipping_charge_paise integer, status text not null default 'booking_pending',
 booked_at timestamptz, notes text, updated_at timestamptz not null default now()
);
create table if not exists public.initiatives (
 id text primary key, title text not null, subtitle text, description text,
 image_reference text, is_active boolean not null default true, updated_at timestamptz not null default now()
);
create table if not exists public.website_content (
 id uuid primary key default gen_random_uuid(), content_type text not null,
 title text, subtitle text, description text, image_reference text, target_url text,
 is_published boolean not null default false, sort_order integer not null default 0,
 updated_at timestamptz not null default now()
);
create table if not exists public.admin_audit_log (
 id uuid primary key default gen_random_uuid(), action text not null, entity_type text not null,
 entity_id text, summary text, created_at timestamptz not null default now()
);
create table if not exists public.razorpay_webhook_events (
 event_id text primary key, event_type text not null, processed_at timestamptz not null default now()
);

-- No direct browser access. The Express server must authenticate the single administrator
-- and use a server-only service-role credential. Add RLS to every business table.
do $$ declare t text; begin
 foreach t in array array['enquiries','products','programmes','registrations','quotations','quotation_items','orders','payments','payment_refunds','shipments','initiatives','website_content','admin_audit_log','razorpay_webhook_events'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from anon, authenticated',t);
 end loop;
end $$;
