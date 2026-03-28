# Scheduler Options

Gold Monitor targets a 30-second refresh cadence for backend polling.

## Option A: Process Loop (local / VM)

Use:

```bash
npm run poll:loop
```

- Runs immediate poll once then repeats every 30s.
- Good for PM2/systemd/docker long-running process.

## Option B: External Cron + API

Use the internal route:

```bash
curl -X POST http://localhost:3000/api/internal/poll -H "x-poll-secret: $POLL_SECRET"
```

Recommended minimum frequency with classic cron is 1 minute. For true 30-second cadence, use:

- two cron lines offset by 30s (if your environment supports sleep), or
- a platform scheduler with sub-minute jobs, or
- Option A loop process.

## Vercel Note

`vercel.json` includes a 1-minute cron example. Upgrade to a long-running worker if strict 30-second polling is required.
