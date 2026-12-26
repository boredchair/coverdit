import type { Context } from "hono";
import type { Env } from "../env";

export function health(c: Context<{ Bindings: Env }>) {
  return c.json({ ok: true, service: "coverdit-api" });
}
