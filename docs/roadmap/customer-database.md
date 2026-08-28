# Customer Database

Planning notes for whether/when to add a database for customer data. Two tracks share this doc because they'd share the same Supabase project and the same Datenschutz treatment. This is an overview and decision log — detailed schema/routes/build-order for Track B live in [`database-implementation.md`](./database-implementation.md).

- **Track A — Repair / Contact CRM.** Persisting the `/contact` form for repair-job tracking. Not started — decision record only.
- **Track B — Digital Shop (Max for Live Patches).** Selling downloadable Max for Live patches via Supabase + Stripe. Planned, not started — see the implementation doc for the how.

---

## Providers & GDPR (shared across both tracks)

**Provider: Supabase** (managed Postgres + auth) — no server to run or maintain, fits a Vercel-deployed SvelteKit app via `@supabase/supabase-js`, and a project already exists (empty, no tables yet). Track B additionally brings in **Stripe** (payment/checkout, already connected via MCP) and activates **Resend** (transactional email — already an installed dependency, currently unused).

**GDPR/Datenschutz gap.** Storing customer PII (name, email, order details) for a German business creates real legal obligations — lawful basis, retention policy, processor list. `/datenschutz` exists as a route but has no real data-processing content yet, since nothing is persisted today. This blocks *both* tracks. Once either ships, `/datenschutz` needs: categories of data stored, legal basis per track (Track B orders lean on Art. 6(1)(b) contract fulfillment; Track A likely legitimate interest/consent), retention (Track B orders: 10 years per German tax law, §147 AO/§257 HGB — longer and legally stickier than Track A), the processor list (Supabase, Stripe, Resend), and a note on cookies (Stripe Checkout's cookies live on `stripe.com`, not this domain).

---

## Track A: Repair / Contact CRM

**Current state:** no database, ORM, or persistence layer exists anywhere in the app. The only customer-data touchpoint is `/contact` (`src/routes/contact/+page.svelte`), which is fully client-side — it builds a `mailto:` link and hands off to the visitor's email client. Nothing is written to disk or sent through a server.

**Decision: not yet.** No write-path exists yet (the form doesn't submit to a server), and the GDPR gap above is unresolved. **Trigger to revisit:** the contact form gets a server write-path, or repair-job/status tracking becomes a real, concrete need.

**Starting schema** (resist over-designing it — expand only when a real need shows up):

| Field        | Type        | Notes                    |
| ------------ | ----------- | ------------------------ |
| `id`         | uuid        | primary key              |
| `name`       | text        |                          |
| `email`      | text        |                          |
| `message`    | text        |                          |
| `status`     | enum        | new / in-progress / done |
| `created_at` | timestamptz | default `now()`          |

---

## Track B: Digital Shop (Max for Live Patches)

**Status: planned, not started.** Full detail in [`database-implementation.md`](./database-implementation.md). Summary of the key decisions:

- **Stripe = checkout only** (hosted Checkout redirect, no Stripe.js). **Supabase = commerce source of truth** (products, orders, files), read/written only from server routes via the service-role key. Product marketing copy lives in `.svx` content files, mirroring the existing blog/project pattern.
- **Account model:** guest checkout now (email collected by Stripe, download link emailed via Resend), accounts later — schema reserves a `user_id` column for future Supabase Auth linkage without needing a rework.
- **File delivery:** private Supabase Storage bucket + a durable `download_tokens` table (long-lived, redemption-capped) that mints short-lived signed URLs on demand — customers get a link that doesn't expire in minutes, but storage access is still tightly gated.
- **VAT/EU digital goods tax:** flagged, not decided — `automatic_tax` is the technical default, but OSS registration is a business/legal call, not made here.
- Five new tables (`products`, `product_files`, `orders`, `order_items`, `download_tokens`), all RLS-locked to server-only access; new deps (`stripe`, `@supabase/supabase-js`, `@supabase/ssr`); new routes under `src/routes/shop/*`; an 11-step build order from schema migration through go-live.

**New dependencies (shared with Track A):** `@supabase/supabase-js` (+ `@supabase/ssr` for SvelteKit server-side session handling).

---

## Workflow

```
git checkout -b dev
```

Build and test there — schema/migrations, write paths, Supabase/Stripe client wiring. Vercel auto-deploys a preview for the branch, so it can be tested live before merging back via a normal PR.

---

## Open Questions

**Track A:**
- Does the contact form get upgraded in place, or does customer intake move to a dedicated flow (e.g. a repair-ticket form separate from general contact)?
- Who needs to read this data — just Marvin, or a future admin view/dashboard?
- Retention policy: how long is customer data kept, and does that get documented in `/datenschutz` before or alongside this work?

**Track B:**
- VAT/OSS registration status — legal/business decision, not resolved here.
- Is a 2-year/100-redemption download-link policy right, or should purchases be "own forever" with no expiry?
- Is any admin surface needed (e.g. to re-send a lost download link), or is manual access via Supabase Studio enough for now? Current plan assumes the latter.
- Confirm the Supabase project region is EU-hosted before go-live.
