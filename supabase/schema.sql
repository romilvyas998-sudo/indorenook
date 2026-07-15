-- IndoreNook MVP schema. Run this in the Supabase SQL editor before enabling live submissions.
create type public.listing_category as enum ('pg', 'tiffin');
create type public.review_status as enum ('pending', 'published', 'rejected');
create type public.submission_status as enum ('pending', 'approved', 'rejected');

create table public.listings (
  id bigint generated always as identity primary key,
  slug text unique not null,
  name text not null,
  category public.listing_category not null,
  locality text not null,
  nearby text,
  address text not null,
  description text not null,
  price_from integer not null,
  gender_preference text check (gender_preference in ('Girls', 'Boys', 'Co-ed')),
  food_type text check (food_type in ('Veg', 'Veg & non-veg')),
  phone text,
  whatsapp text,
  amenities text[] default '{}',
  verified boolean default false,
  featured boolean default false,
  published boolean default false,
  created_at timestamptz default now()
);

create table public.listing_images (
  id bigint generated always as identity primary key,
  listing_id bigint references public.listings(id) on delete cascade not null,
  image_url text not null,
  sort_order integer default 0
);

create table public.reviews (
  id bigint generated always as identity primary key,
  listing_id bigint references public.listings(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete set null,
  display_name text not null,
  rating smallint not null check (rating between 1 and 5),
  body text not null,
  status public.review_status default 'pending',
  created_at timestamptz default now()
);

create table public.business_submissions (
  id bigint generated always as identity primary key,
  business_name text not null,
  category public.listing_category not null,
  contact_name text not null,
  phone text not null,
  whatsapp text,
  locality text not null,
  address text not null,
  price_from integer not null,
  description text not null,
  status public.submission_status default 'pending',
  created_at timestamptz default now()
);

alter table public.listings enable row level security;
alter table public.listing_images enable row level security;
alter table public.reviews enable row level security;
alter table public.business_submissions enable row level security;

create policy "Anyone can see published listings" on public.listings for select using (published = true);
create policy "Anyone can see images of published listings" on public.listing_images for select using (exists (select 1 from public.listings where listings.id = listing_images.listing_id and listings.published = true));
create policy "Anyone can see published reviews" on public.reviews for select using (status = 'published');
-- Public inserts are deliberately left to the server routes using the service-role key.
