# Gold Monitor v1

Production-leaning first version of a gold monitoring app built with Next.js + TypeScript + Tailwind + Prisma (PostgreSQL schema).

## What is included

- App Router setup with clean modern UI
- Homepage showing:
  - current price
  - today change
  - account gold buy/sell
  - 7-day trend chart (wired to backend APIs)
- Monitor page with threshold alert UI inspired by reminder apps
- Backend APIs for:
  - current gold data
  - snapshot fetch/store
  - alert rule CRUD-lite (create/list/patch)
  - alert checks
  - internal poll trigger endpoint
- ICBC endpoint integration adapter layer
- Poll-ready architecture for 30s cadence
- Prisma schema for PostgreSQL (DB init by user later)
- Seed/sample fallback so app runs before DB init
- Scheduler docs and scripts

## Project structure

- `app/` App Router pages and API routes
- `components/` UI components
- `lib/services/` domain services (ICBC, snapshots, alerts)
- `prisma/schema.prisma` PostgreSQL schema
- `scripts/` poll scripts
- `docs/` implementation and scheduler notes

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Copy env file:

```bash
cp .env.example .env.local
```

3. Run dev server:

```bash
npm run dev
```

App runs even without database initialization by using sample + in-memory fallback.

## Database setup (later)

When PostgreSQL is ready:

1. Set `DATABASE_URL` in `.env.local`
2. Generate Prisma client:

```bash
npm run prisma:generate
```

3. Run migration:

```bash
npm run prisma:migrate -- --name init
```

4. Seed initial records:

```bash
npm run prisma:seed
```

## ICBC endpoint configuration

Set these in `.env.local` if you have official endpoint/auth values:

- `ICBC_ACCOUNT_GOLD_URL`
- `ICBC_MARKET_GOLD_URL`
- `ICBC_AUTH_HEADER`
- `ICBC_AUTH_TOKEN`

The adapter in `lib/services/icbc.ts` normalizes multiple possible key styles from endpoint payloads.

## Polling and scheduler

### One-off poll

```bash
npm run poll:once
```

### Loop poll (30s cadence)

```bash
npm run poll:loop
```

### Internal endpoint trigger

`POST /api/internal/poll` with optional `x-poll-secret` header if `POLL_SECRET` is set.

See `docs/scheduler.md` for cron and deployment options.

## API routes

- `GET /api/gold/current`
- `GET /api/gold/snapshots`
- `POST /api/gold/snapshots`
- `GET /api/alerts`
- `POST /api/alerts`
- `PATCH /api/alerts/:id`
- `GET /api/alerts/check`
- `POST /api/internal/poll`

## Quality checks

Run:

```bash
npm run typecheck
npm run lint
npm run build
```

In this environment, lint, typecheck, and build pass.

## Docs

- `docs/architecture.md`
- `docs/scheduler.md`
