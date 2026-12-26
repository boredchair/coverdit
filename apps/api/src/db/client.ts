import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Create one client per request. Workers do not share connections across requests.
export function getDb(databaseUrl: string) {
  return drizzle(neon(databaseUrl), { schema });
}
