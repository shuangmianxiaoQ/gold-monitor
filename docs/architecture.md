# Gold Monitor v1 Architecture

## Stack

- Next.js 14 App Router + TypeScript
- Tailwind CSS for styling
- Prisma ORM (PostgreSQL schema)
- ICBC-linked endpoint adapters in `lib/services/icbc.ts`

## Core Flows

1. **Poll flow (target 30s)**
   - Trigger: `POST /api/internal/poll` or `npm run poll:loop`
   - Steps:
     - Fetch account-gold and market data from ICBC endpoints
     - Normalize to a snapshot model
     - Persist snapshot (if database is configured)
     - Evaluate alert rules

2. **Homepage flow**
   - Server fetches `getCurrentOverview()`
   - Client refreshes from `/api/gold/current` every 30 seconds
   - Displays current price, today change, buy/sell, and 7-day trend chart

3. **Monitor flow**
   - Fetch active alert rules from `/api/alerts`
   - Create or toggle rules via API
   - Rules are evaluated in poll route / scripts

## Fallback Behavior

- When `DATABASE_URL` is not set (or DB unavailable), repositories fall back to in-memory + sample data.
- This allows app startup and UI/API testing before DB initialization.

## Files to Extend Next

- Notification dispatch: attach to `evaluateAlerts()` output in `lib/services/alert-evaluator.ts`
- Multi-symbol support: replace single symbol constant with symbol catalog
- Alert history table: add Prisma model and write in poll route
