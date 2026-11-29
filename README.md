# KOFI

Private personal finance app: budgeting, rentals, investing and an owner-only advisor.
The PRD (`docs/PRD.md`) is the source of truth; working rules are in `CLAUDE.md`.

## Setup

Requires Node 20+ (see `.nvmrc`), Corepack (for pnpm) and, for the local database, Docker.

```
corepack enable
pnpm install
cp .env.example .env.local   # fill in values; never commit it
pnpm dev
```

## Commands

```
pnpm dev          # web app
pnpm test         # unit tests
pnpm test:db      # RLS and database tests (needs `supabase start`)
pnpm lint && pnpm typecheck
```
