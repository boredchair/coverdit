import * as Sentry from "@sentry/cloudflare";
import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Env } from "./env";
import { logger } from "./lib/logger";
import { health } from "./routes/health";
import { stripeWebhook } from "./routes/stripe";

const app = new Hono<{ Bindings: Env }>();

app.use("*", cors());
app.get("/health", health);
app.post("/webhooks/stripe", stripeWebhook);

app.onError((err, c) => {
  logger.error("unhandled_error", { message: err.message, path: c.req.path });
  Sentry.captureException(err);
  return c.json({ error: "internal_error" }, 500);
});

export default Sentry.withSentry(
  (env: Env) => ({
    dsn: env.SENTRY_DSN,
    tracesSampleRate: 0.1,
  }),
  app,
);
