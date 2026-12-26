import type { Context } from "hono";
import Stripe from "stripe";
import type { Env } from "../env";
import { logger } from "../lib/logger";

// Stripe retries failed deliveries, so every handler below must be idempotent.
export async function stripeWebhook(c: Context<{ Bindings: Env }>) {
  const signature = c.req.header("stripe-signature");
  if (!signature) return c.json({ error: "missing_signature" }, 400);

  const stripe = new Stripe(c.env.STRIPE_SECRET_KEY, {
    httpClient: Stripe.createFetchHttpClient(),
  });

  const body = await c.req.text();
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      body,
      signature,
      c.env.STRIPE_WEBHOOK_SECRET,
      undefined,
      Stripe.createSubtleCryptoProvider(),
    );
  } catch {
    logger.warn("stripe_signature_invalid");
    return c.json({ error: "invalid_signature" }, 400);
  }

  switch (event.type) {
    case "checkout.session.completed":
      // TODO: mark the order or subscription as paid, idempotently, keyed on event.id or session.id
      break;
    default:
      break;
  }

  logger.info("stripe_event_received", { type: event.type, id: event.id });
  return c.json({ received: true });
}
