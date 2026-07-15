# IndoreNook

A mobile-first local services directory for Indore. The MVP launches with PG/hostel and tiffin categories, browsing filters, listing detail pages, review capture, and a manually-reviewed business submission flow.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add Supabase credentials when ready.
3. Run `npm run dev` and open `http://localhost:3000`.

## Supabase handoff

Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL editor. The public site currently uses carefully labelled demo records from `data/listings.ts`; move verified records into `listings` after the initial local research pass. The submission and review API routes automatically save into Supabase when the environment variables are configured, otherwise they act as a safe demo flow.

For production, add `SUPABASE_SERVICE_ROLE_KEY` only as a Vercel server-side environment variable (never expose it in the browser), and connect a proper authenticated moderation dashboard before accepting significant submission volume.
