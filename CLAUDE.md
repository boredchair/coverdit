# Coverdit: project brief for Claude Code

## What this is
Coverdit is a mobile app (Expo / React Native) backed by an API on Cloudflare Workers, with data in Neon Postgres, payments through Stripe, and errors and logs in Sentry.

## Layout
- `apps/mobile`: Expo app using Expo Router (file-based routes in `app/`).
- `apps/api`: Cloudflare Worker using Hono. Entry point `src/index.ts`.
  - `src/routes/`: HTTP handlers. Stripe webhook lives in `routes/stripe.ts`.
  - `src/db/`: Drizzle schema and the Neon client. Migrations live in `apps/api/drizzle/`.
  - `src/lib/`: shared server utilities (logging, Sentry).
- `packages/shared`: Zod schemas and types used by both the app and the API. Change API contracts here first.

## Commands
- Install: `pnpm install`
- API locally: `pnpm api:dev` (reads `apps/api/.dev.vars`)
- Mobile: `pnpm mobile:start`
- Typecheck everything: `pnpm typecheck`
- Lint and format: `pnpm lint` (fix with `pnpm lint:fix`)
- Database migrations: `pnpm --filter @coverdit/api db:generate` then `db:migrate`
- Deploy API: `pnpm api:deploy`

## Rules
- Never commit secrets. Local values go in `apps/api/.dev.vars`; production values go in `wrangler secret put`.
- Verify every Stripe webhook signature with `constructEventAsync` before acting on the event. Make handlers idempotent, since Stripe retries.
- Schema changes go through Drizzle migrations, never hand-edited SQL in Neon.
- Shared request and response types belong in `packages/shared`, not duplicated in the app or the API.
- Keep Workers code free of Node-only APIs unless `nodejs_compat` covers them.
- Log through `src/lib/logger.ts`. Do not log request bodies, card data, or tokens.
- Before finishing a change: run `pnpm typecheck` and `pnpm lint`.

## Status
Early scaffold. No test runner yet; add Vitest when the first business logic lands.
