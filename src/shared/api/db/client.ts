import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { serverEnv } from "@/shared/config/serverEnv";
import * as schema from "./schema";

/**
 * The storefront's database: Drizzle over Neon's HTTP driver, one HTTPS
 * request per query and no connection to keep open, which suits serverless
 * functions. It has no interactive transactions; `db.batch([...])` runs
 * several statements in one. Creating it opens nothing, so a module that
 * imports it costs nothing until it queries.
 */
export const db = drizzle(neon(serverEnv.databaseUrl), { schema });

/* The storefront's database client. */
export type Db = typeof db;
