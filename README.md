# Coverdit

Mobile app (Expo) with an API on Cloudflare Workers, Neon Postgres, Stripe, and Sentry.

## Prerequisites
- Node 20+
- pnpm 9 (`corepack enable`)
- Accounts: Cloudflare, Neon, Stripe (test mode), Sentry
- For the mobile app: Expo Go on a device, or Xcode / Android Studio simulators

## Setup
```bash
pnpm install
cp .env.example apps/api/.dev.vars   # then fill in real test values
```

## Run
```bash
pnpm api:dev          # API at http://localhost:8787
pnpm mobile:start     # Expo dev server
```

Forward Stripe test webhooks to the local API with the Stripe CLI:
```bash
stripe listen --forward-to localhost:8787/webhooks/stripe
```

## Check
```bash
pnpm typecheck
pnpm lint
```

## Deploy
```bash
cd apps/api
pnpm wrangler secret put DATABASE_URL
pnpm wrangler secret put STRIPE_SECRET_KEY
pnpm wrangler secret put STRIPE_WEBHOOK_SECRET
pnpm wrangler secret put SENTRY_DSN
pnpm api:deploy
```

## Working with Claude Code
Clone the repo, install dependencies, then run `claude` in the project root with your own account. `CLAUDE.md` gives Claude the project context.
