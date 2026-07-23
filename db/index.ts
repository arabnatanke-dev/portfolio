import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

/** Returns a typed Drizzle client after verifying the D1 binding is available. */
export function getDb() {
  if (!env.DB) {
    throw new Error(
      "Cloudflare D1 binding `DB` is unavailable. Configure the binding in the Cloudflare runtime before using the database."
    );
  }

  return drizzle(env.DB, { schema });
}
