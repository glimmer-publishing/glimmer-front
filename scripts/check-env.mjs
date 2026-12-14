/**
 * Fails the build when an environment variable the storefront relies on is
 * missing, so a deployment without it never goes live. Runs as `prebuild`
 * (npm runs it before `npm run build`, on Vercel too). The code itself
 * assumes every variable listed here is set and has no fallback for it.
 *
 * It loads the same .env files Next does (@next/env), so a local build sees
 * .env.local. The environment is told apart exactly as in
 * src/shared/config/env.ts (`isProduction`) and next-sitemap.config.js:
 * keep the three in sync.
 */
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());

const vercelEnv = process.env.VERCEL_ENV || process.env.NEXT_PUBLIC_VERCEL_ENV;
const isProduction = vercelEnv === "production";

/**
 * Needed in every environment: accounts, the order mirror, letter links,
 * and the OAuth apps of "Continue with Google / Facebook".
 */
const REQUIRED = [
  "DATABASE_URL",
  "BETTER_AUTH_SECRET",
  "BETTER_AUTH_URL",
  "NEXT_PUBLIC_SITE_URL",
  "GOOGLE_CLIENT_ID",
  "GOOGLE_CLIENT_SECRET",
  "FACEBOOK_CLIENT_ID",
  "FACEBOOK_CLIENT_SECRET",
];

/**
 * Needed in production only. Preview is not connected to KeyCRM on purpose
 * (see CLAUDE.md), so these must never be required there.
 */
const REQUIRED_IN_PRODUCTION = ["CRM_API_KEY", "KEYCRM_WEBHOOK_SECRET"];

/* Values that must be absolute URLs. */
const URLS = ["BETTER_AUTH_URL", "NEXT_PUBLIC_SITE_URL"];

const required = isProduction
  ? [...REQUIRED, ...REQUIRED_IN_PRODUCTION]
  : REQUIRED;

const missing = required.filter((name) => !process.env[name]?.trim());
const notUrls = URLS.filter((name) => {
  const value = process.env[name];
  if (!value) return false;
  try {
    new URL(value);
    return false;
  } catch {
    return true;
  }
});

if (missing.length || notUrls.length) {
  const environment = isProduction ? "production" : vercelEnv || "local";
  console.error(`\nEnvironment check failed (${environment}):`);
  missing.forEach((name) => console.error(`  missing: ${name}`));
  notUrls.forEach((name) => console.error(`  not a URL: ${name}`));
  console.error(
    "\nSet them for this environment (Vercel → Settings → Environment Variables, or .env.local) and build again.\n"
  );
  process.exit(1);
}

console.log(
  `Environment check passed (${isProduction ? "production" : vercelEnv || "local"}).`
);
