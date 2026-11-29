# KOFI — instructions for Claude Code

KOFI is a private personal finance app: budgeting, rental management, investing and an owner-only investment advisor.
`docs/PRD.md` (PRD v1.0, signed off 29 Nov 2026) is the source of truth. If this file and the PRD disagree, the PRD wins. If the PRD is silent or ambiguous, stop and ask; never invent behaviour.

## How we work

- One requirement ID per task, branch and pull request. Branch: `feat/BUD-07-monthly-limits`. Commit subject starts with the ID: `BUD-07: add monthly limit per category`.
- Build in tier order: all Alpha Musts first, then Beta Musts, then Should and Could. Never pull a Beta item forward at the cost of an Alpha Must.
- For any change touching more than 2 files: write a short plan first (files, migrations, tests) and wait for approval.
- Every acceptance criterion in the PRD becomes at least one automated test. A requirement is not done until its tests pass.
- If you change behaviour the PRD describes, say so and propose the PRD edit in the PR description.

## Stack

- Monorepo: pnpm workspaces + Turborepo. TypeScript `strict` everywhere.
- Web: Next.js (App Router), Tailwind CSS, shadcn/ui, Recharts. Hosted on Vercel Hobby, functions in `fra1`.
- Mobile (Beta): Expo, sharing `packages/core`. Do not start until the Beta tier.
- Backend: Supabase in an EU region — Postgres, Auth (email + password + MFA), row-level security, Storage, Edge Functions (Deno).
- Validation: Zod at every boundary (forms, API routes, Edge Functions, CSV rows, n8n payloads).
- Tests: Vitest (unit, `packages/core`), Supabase database tests for RLS, Playwright for a few end-to-end flows.
- Use the current stable version of each tool at scaffold time; pin exact versions in the lockfile.

## Repo layout

```
apps/web/            Next.js web app
apps/mobile/         Expo iPhone app (Beta only)
packages/core/       pure domain logic: money, FX, P&L, FIFO, import parsing, matching, projections
packages/db/         generated Supabase types, typed query helpers
supabase/migrations/ SQL migrations, one per change
supabase/functions/  Edge Functions: ingest-invoice, advisor-run, jobs
supabase/tests/      RLS and database tests
integrations/n8n/    exported n8n workflow JSON (no secrets)
fixtures/            import samples + expected results (PRD section 15)
docs/PRD.md          the PRD
```

## Commands

```
pnpm install
pnpm dev             # web app against local Supabase
pnpm test            # all unit tests
pnpm test:db         # RLS and database tests
pnpm lint && pnpm typecheck
supabase start       # local Supabase (Docker)
supabase db reset    # re-apply migrations + seed
supabase gen types typescript --local > packages/db/src/types.ts
```

## Domain rules (do not break)

- **Money:** never floats. Store amounts as `bigint` minor units (grosze, cents) plus an ISO currency code. Round only for display.
- **FX:** convert to PLN at the NBP Table A rate of the transaction date. NBP publishes on working days only: on weekends and holidays use the last rate published before that date. Store rates as `numeric(12,6)`.
- **Time:** business dates are `date`; events are `timestamptz`. "Today", due dates and month boundaries use `Europe/Warsaw`.
- **Cash basis:** P&L counts paid transactions by paid date. Expected entries never count.
- **Transfers** between own accounts are never income or cost.
- **Invoices are obligations, not costs.** Only the bank transaction that pays an invoice enters P&L.
- **Deposits** never enter P&L, except the retained part.
- **Rentals:** money attaches to the location; the agreement link is optional. Rental costs are excluded from the spending headline and budget limits; they are included in the personal P&L, with tenant-repaid bills netted.
- **Cost type** (Fixed, Regular, One-off) is separate from category; it defaults from the category and can be changed per transaction.
- **Gains:** FIFO, oldest lot first.
- Put these rules in `packages/core` as pure, tested functions. UI and SQL call them; they never re-implement them.

## Security rules (do not break)

- Every table has `user_id uuid not null default auth.uid()` and row-level security enabled **in the same migration that creates it**, with a test proving user A cannot read or change user B's rows.
- The service-role key is used only inside Edge Functions. Never in `apps/*`, never in n8n, never in a client bundle, never committed.
- `ingest-invoice` accepts requests only with the ingest secret (env var `INGEST_SECRET`), validates with Zod, logs to `ingest_events`, and is idempotent on biller + invoice number.
- The advisor is owner-only: check the owner flag server-side on every advisor call. Agent tools are read-only; no tool may write data, trade or move money.
- No third-party analytics, ad trackers or error-reporting SDKs that send user data outside the EU.
- Uploaded CSVs are deleted when the import finishes or fails. Contract PDFs are the only stored files (private bucket, owner-only access).
- Never log full transaction rows, tenant details or invoice payloads to the console or to external services.
- Secrets live in `.env.local` (git-ignored), Vercel env vars and Supabase secrets. Keep `.env.example` up to date with names only.

## Data

- Never put real personal data in code, seeds or tests outside `fixtures/`.
- Until real samples arrive, generate synthetic fixtures that follow PRD section 15, each with its expected result in a sibling `*.expected.json`.
- Seed data (`supabase/seed.sql`) creates one owner user, the default category tree (PRD 5.2) and synthetic sample data.

## Out of scope — do not build

Live bank or broker connections; payments, trading or money movement; advice to anyone but the owner; tax filing or tax estimates; shared household budgets; offline mode; Android; billing; notifications (Phase 2); stored invoice PDFs; invoice line items.

## Definition of done

1. Acceptance-criterion tests for the requirement ID pass.
2. RLS tested for any new table.
3. `pnpm lint`, `pnpm typecheck` and all tests green in CI.
4. No secrets or real personal data in the diff.
5. Works at 390 px width (DSH-10) if it is a screen.
6. PR description lists the ID, what was built and any proposed PRD change.
