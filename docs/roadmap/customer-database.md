# Customer Database

Planning notes for whether/when to add a database for customer data (contact submissions, repair job tracking). Not started — this is a decision record, revisit when a real trigger shows up below.

---

## Current State

No database, ORM, or persistence layer exists anywhere in the app. The only customer-data touchpoint is `/contact` (`src/routes/contact/+page.svelte`), which is fully client-side — it builds a `mailto:` link and hands off to the visitor's own email client. Nothing is written to disk or sent through a server.

---

## Decision: not yet

- **No write-path exists.** A database needs something feeding it. The contact form doesn't submit to a server at all right now — there's nothing to persist.
- **GDPR/Datenschutz gap.** Storing customer PII (name, email, repair details) for a German business creates real legal obligations — a privacy policy, a lawful basis for storage, a retention policy. `/datenschutz` doesn't exist as a route yet either. Standing up a customer DB before that policy exists is a legal gap, not just a technical one.

**Trigger to revisit:** the contact form gets upgraded to persist submissions server-side (instead of just opening the visitor's mail client), or repair-job/status tracking becomes a real, concrete need.

---

## When it's time: provider & schema

**Provider: Supabase** (managed Postgres + auth)
- No server to run or maintain — fits a Vercel-deployed SvelteKit app via `@supabase/supabase-js`
- A Supabase connector is already available in this environment, so there's less new tooling to wire up from scratch
- Alternative if staying fully inside Vercel's own ecosystem: Vercel Postgres / Neon

**Starting schema — resist over-designing it:**

| Field | Type | Notes |
|---|---|---|
| `id` | uuid | primary key |
| `name` | text | |
| `email` | text | |
| `message` | text | |
| `status` | enum | new / in-progress / done |
| `created_at` | timestamptz | default `now()` |

Expand only when a real need shows up (e.g. linking repair jobs to a customer) — don't design the full CRM schema upfront.

**New dependencies:** `@supabase/supabase-js` (+ `@supabase/ssr` for SvelteKit server-side session handling)

---

## Workflow

```
git checkout -b feature/customer-database
```

Build and test there — schema/migrations, the actual write path (likely replacing or supplementing the `mailto:` contact form), Supabase client wiring. Vercel auto-deploys a preview for the branch, so it can be tested live before merging back via a normal PR.

---

## Open Questions

- Does the contact form get upgraded in place, or does customer intake move to a dedicated flow (e.g. a repair-ticket form separate from general contact)?
- Who needs to read this data — just Marvin, or a future admin view/dashboard?
- Retention policy: how long is customer data kept, and does that get documented in `/datenschutz` before or alongside this work?
