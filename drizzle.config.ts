import { defineConfig } from "drizzle-kit";

/**
 * Config for the drizzle-kit CLI only, run from a terminal; the storefront
 * never reads this file (it connects through src/shared/api/db/client.ts).
 *
 * - `npm run db:generate` writes a migration into drizzle/ from
 *   src/shared/api/db/schema.ts. Offline: no database is touched.
 * - `npm run db:migrate:preview` applies pending migrations to the Neon
 *   `preview` branch, reading .env.local.
 * - `npm run db:migrate:production` applies them to the `main` branch,
 *   reading .env.migrate.production (gitignored; holds only that branch's
 *   DATABASE_URL_UNPOOLED). Run it after preview has been tested.
 *
 * Migrations use the direct (unpooled) connection: Neon's pooler runs in
 * transaction mode, which does not suit schema changes. The app uses the
 * pooled DATABASE_URL. Each branch records what it has applied in
 * drizzle.__drizzle_migrations, so running a command twice is harmless.
 */
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/shared/api/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DATABASE_URL_UNPOOLED ?? "",
  },
});
