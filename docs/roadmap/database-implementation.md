# Database Implementation: Digital Shop (Max for Live Patches)

Detailed implementation plan for **Track B** in [`customer-database.md`](./customer-database.md) — selling Max for Live patches via Supabase + Stripe. That doc has the decision context; this one has the schema, routes, and build order for whenever implementation actually starts.

**Status: planned, not started.** No code, migrations, or Stripe/Supabase writes exist yet. Implementation should proceed one step at a time (see "Build order"), not all at once.

---

## Architecture

Stripe is a pure payment/checkout engine — hosted Checkout redirect, no Stripe.js/Elements needed anywhere. Supabase is the commerce source of truth (price, publish state, file pointers, order/fulfillment records), accessed **only** from SvelteKit server routes via the service-role key, never from the client. Marketing content (long description, demo media, compatibility notes) lives in `.svx` files under `src/content/shop/[slug]/{en,de}.svx`, following the same pattern already used for blog/project posts (`src/lib/data/projects.ts`, `import.meta.glob`), joined to the Supabase row by `slug`.

Stripe Products/Prices are created manually, out-of-band (Dashboard or Stripe MCP, **test mode during development**), and their IDs pasted into the Supabase `products` row. No automated two-way sync — this is a handful of SKUs, and the Checkout Session always charges off the real `stripe_price_id`, so any display-cache drift in Supabase's `price_cents` never affects what a customer is actually charged (just remember to update both when a price changes).

> **Stripe mode note:** the connected Stripe account only exposed a **livemode** context when checked. Development and preview testing must use Stripe **test-mode** keys (toggle in the Stripe Dashboard) — treat any live Product/Price creation as a go-live-only action, not something to do while building.

## Account model

**Guest checkout now, accounts later.** Stripe Checkout collects the buyer's email; after payment, a download-access link is emailed (via Resend) — no login required for v1. The schema reserves a nullable `user_id` on `orders` pointing at `auth.users` (a table that always exists in a Supabase project) so Supabase Auth accounts can be added later without a schema rework: add a `select` policy on `auth.uid() = user_id`, populate `user_id` at checkout time once sessions exist, and offer a "claim past guest orders by email" flow.

## Schema

All tables in the `public` schema, `uuid` primary keys via `gen_random_uuid()`.

```sql
create table products (
  id                 uuid primary key default gen_random_uuid(),
  slug               text unique not null,
  stripe_product_id  text not null,
  stripe_price_id    text not null unique,
  price_cents        integer not null,
  currency           text not null default 'eur',
  published          boolean not null default false,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create table product_files (
  id             uuid primary key default gen_random_uuid(),
  product_id     uuid not null references products(id) on delete cascade,
  storage_bucket text not null default 'patch-files',
  storage_path   text not null,
  label          text not null default 'Download',
  version        text not null default '1.0',
  created_at     timestamptz not null default now()
);

create type order_status as enum ('pending', 'paid', 'refunded', 'failed');

create table orders (
  id                         uuid primary key default gen_random_uuid(),
  stripe_checkout_session_id text not null unique,
  stripe_payment_intent_id   text,
  stripe_customer_id         text,
  email                      text not null,
  user_id                    uuid references auth.users(id),
  status                     order_status not null default 'pending',
  amount_total_cents         integer not null,
  currency                   text not null default 'eur',
  created_at                 timestamptz not null default now(),
  updated_at                 timestamptz not null default now()
);

create table order_items (
  id                uuid primary key default gen_random_uuid(),
  order_id          uuid not null references orders(id) on delete cascade,
  product_id        uuid not null references products(id),
  stripe_price_id   text not null,
  unit_amount_cents integer not null,
  quantity          integer not null default 1
);

create table download_tokens (
  id               uuid primary key default gen_random_uuid(),
  order_id         uuid not null references orders(id) on delete cascade,
  token            text not null unique,
  expires_at       timestamptz not null,
  max_redemptions  integer not null default 100,
  redemption_count integer not null default 0,
  last_redeemed_at timestamptz,
  created_at       timestamptz not null default now()
);

create index on order_items (order_id);
create index on download_tokens (order_id);
```

`order_items.unit_amount_cents` and `stripe_price_id` are snapshotted at purchase time, so a later price change never rewrites history.

## Row Level Security

Enable RLS on all five tables, **default-deny** — no policies for `anon`/`authenticated`. Every read and write happens through SvelteKit server routes using the service-role key, which bypasses RLS entirely; nothing in this design calls Supabase from the client. `product_files` and `download_tokens` must never get a client-facing policy — they're what gates paid content. Only add a narrow public `select` policy on `products where published = true` later if a client-side read ever becomes genuinely necessary — not needed here, since listing pages use SSR `load` functions.

## File delivery

Two layers: a durable link the customer can revisit, and a short-lived URL that actually touches storage.

- Private Supabase Storage bucket `patch-files` — no public Storage policies. Only the service-role key can call `createSignedUrl`.
- `download_tokens`: one row per **order** (not per item, so one email link covers every purchased file). Proposed default: 2-year expiry, 100-redemption cap — generous enough that a legitimate buyer can come back on a new computer years later without needing an account, while still being revocable.
- Flow: the webhook emails a link to `/shop/download/[token]` → that page validates the token server-side and lists the purchased files by name (no storage paths ever exposed to the client) → each file is a link to `/shop/download/[token]/file/[fileId]`, a server route that re-validates the token, mints a 60-second Storage signed URL, increments the redemption count, and redirects. The browser downloads directly from Supabase's CDN — no file bytes proxied through a Vercel function.

## New routes

| Route | Purpose |
| --- | --- |
| `src/routes/shop/+page.svelte` + `+page.server.ts` | List published products (Supabase read + `.svx` merge), same shape as `/projects` |
| `src/routes/shop/[slug]/+page.svelte` + `+page.server.ts` | Product detail + "Buy" button, same shape as `/projects/[slug]` |
| `src/routes/shop/checkout/+server.ts` | `POST { productSlug }` — server re-looks-up the product (never trusts a client-submitted price), creates a Stripe Checkout Session, returns `{ url }` for redirect |
| `src/routes/shop/webhook/+server.ts` | Stripe webhook receiver (a SvelteKit route, not a Supabase Edge Function, since the site already deploys on Vercel) |
| `src/routes/shop/success/+page.svelte` (+ optional `+page.server.ts`) | Post-checkout landing page; says "check your email" since the webhook may land after the redirect |
| `src/routes/shop/download/[token]/+page.server.ts` + `+page.svelte` | Token validation + file listing |
| `src/routes/shop/download/[token]/file/[fileId]/+server.ts` | Per-file signed-URL mint + redirect |
| `src/lib/server/supabase.ts` | Service-role Supabase client (`SUPABASE_SERVICE_ROLE_KEY`) |
| `src/lib/server/stripe.ts` | Stripe SDK client (`STRIPE_SECRET_KEY`) |
| `src/lib/data/shop.ts` | `.svx` content-glob loader mirroring `projects.ts` |

Checkout Session config: `mode: 'payment'`, one line item at `stripe_price_id`, `success_url`/`cancel_url`, `automatic_tax: { enabled: true }` (see VAT note below), `metadata: { product_id, product_slug }` for reconciliation.

## Webhook logic (`checkout.session.completed`)

1. Read the **raw** request body (`await request.text()`) — must bypass SvelteKit's body parsing, since Stripe's signature check needs the exact bytes.
2. Verify the `stripe-signature` header via `stripe.webhooks.constructEvent(rawBody, sig, STRIPE_WEBHOOK_SECRET)`; reject with 400 on failure.
3. Retrieve the session with expanded line items (the webhook payload doesn't include them by default).
4. `insert into orders (...) on conflict (stripe_checkout_session_id) do nothing returning id` — this is the idempotency gate for Stripe's webhook redelivery. No row back means this session was already processed; skip to step 7.
5. If newly inserted: insert one `order_items` row per line item, snapshotting price at purchase time.
6. Insert a `download_tokens` row, send the confirmation email via Resend with the `/shop/download/[token]` link.
7. Return 200 promptly regardless. Don't fail the handler on a Resend error — log it; "email support for a resend link" is the acceptable v1 recovery path.

Not needed for v1: `charge.refunded` handling (flip `orders.status`) and `payment_intent.payment_failed` are flagged as optional future extras — failed Checkout attempts never produce an order row at all, so there's no "abandoned cart" state to track.

## EU VAT / digital goods tax — flagged, not decided here

`automatic_tax: { enabled: true }` on the Checkout Session is the pragmatic technical default, but it depends on business/legal steps this doc doesn't resolve:

- Requires enabling **Stripe Tax** in the Dashboard (adds a small per-transaction fee).
- EU B2C digital-goods sales are generally taxed at the **customer's** country from the first sale — a different regime than domestic Kleingewerbe VAT exemption. Whether OSS (One-Stop-Shop) registration is required is a tax-advisor question.
- Also decide `tax_behavior` (prices shown inclusive vs. exclusive of tax) on the Stripe Price when this is set up.

## New dependencies

`stripe`, `@supabase/supabase-js`, `@supabase/ssr` (not strictly required for a guest-only v1 since there's no session/cookie handling yet, but worth adding now to avoid a second migration when accounts land).

## New environment variables (names only)

`PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY` (test-mode value for dev/preview, live only at go-live), `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`.

Not needed for v1: anon/publishable keys — no client-side Supabase or Stripe.js calls in this design. No `.env.example` exists yet despite `.gitignore` already special-casing it (`!.env.example`) — creating one with these names (placeholder values only) is part of this work.

## Build order

Each step is independently testable before moving to the next:

1. Schema + RLS migration
2. Private Storage bucket (`patch-files`)
3. Stripe test-mode Product/Price for 1–2 sample patches, manually inserted into `products`
4. Shop listing + detail pages (`/shop`, `/shop/[slug]`) — no payment code yet
5. Checkout session route — testable against Stripe's hosted test Checkout with a `4242…` test card
6. Webhook route — test via Stripe CLI `stripe listen` locally, or a Dashboard test endpoint against a Vercel preview URL
7. Resend confirmation email
8. File delivery routes, with one real uploaded file end-to-end
9. Success page polish
10. Datenschutz copy — written last, to describe what's actually implemented rather than a moving target
11. **Go-live checklist** (separate from the build order): swap to live Stripe keys in Vercel env vars; create live-mode Products/Prices; register the live webhook endpoint + secret; resolve VAT/OSS registration and enable Stripe Tax if decided; confirm the Supabase project region and Stripe/Resend DPAs; do one real low-value end-to-end purchase before announcing.
