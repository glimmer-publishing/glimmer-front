import "server-only";

/**
 * Every server-only environment variable, in one place. Importing this file
 * from a client component fails the build (server-only), so no secret can
 * reach the browser. A missing value is undefined: each integration decides
 * whether that disables it (Telegram, Resend) or is an error (KeyCRM,
 * MonoPay). The ones scripts/check-env.mjs requires fail the build
 * instead. CRM_API_KEY and every MONOPAY_* value are Production-scoped in
 * Vercel on purpose; see CLAUDE.md.
 */
export const serverEnv = {
  /* KeyCRM's API key. Production only: preview never writes to KeyCRM. */
  crmApiKey: process.env.CRM_API_KEY,
  /* The two MonoPay merchant accounts. Production only. */
  monopay: {
    main: { token: process.env.MONOPAY_TOKEN },
    nationalCashback: { token: process.env.MONOPAY_NATIONAL_CASHBACK_TOKEN },
  },
  /* The operations bot and group; each environment has its own. */
  telegram: {
    botId: process.env.TELEGRAM_BOT_ID,
    chatId: process.env.TELEGRAM_CHAT_ID,
  },
  /**
   * NEXT_PUBLIC_NOVA_POSHTA_API_KEY is read only as a fallback until
   * NOVA_POSHTA_API_KEY is set everywhere; read here, it is not bundled.
   */
  novaPoshtaApiKey:
    process.env.NOVA_POSHTA_API_KEY ||
    process.env.NEXT_PUBLIC_NOVA_POSHTA_API_KEY ||
    "",
  /* Resend, shared by every environment: preview sends real email. */
  resendApiKey: process.env.RESEND_API_KEY,
  /* Signs the Sanity publish webhook that calls POST /api/revalidate. */
  sanityRevalidateSecret: process.env.SANITY_REVALIDATE_SECRET,
  /* Vercel Cron's bearer token for GET /api/revalidate. */
  cronSecret: process.env.CRON_SECRET,
  /**
   * Neon Postgres (pooled URL): accounts, saved checkout details and the
   * order mirror. Production uses the `main` branch, preview and local dev
   * the `preview` branch. Required: scripts/check-env.mjs fails the build
   * without it, so it is read as always set.
   */
  databaseUrl: process.env.DATABASE_URL as string,
  /**
   * Better Auth: signs session cookies and tokens. Differs per environment.
   * Required.
   */
  betterAuthSecret: process.env.BETTER_AUTH_SECRET as string,
  /* Better Auth: the canonical origin its links and cookies use. Required. */
  betterAuthUrl: process.env.BETTER_AUTH_URL as string,
  /**
   * Shared secret of the KeyCRM status webhook (POST /api/keycrm/webhook).
   * Production only, where the build requires it: preview is not connected
   * to KeyCRM.
   */
  keycrmWebhookSecret: process.env.KEYCRM_WEBHOOK_SECRET,
  /**
   * The OAuth apps of "Continue with Google / Facebook", one of each shared
   * by every environment (their redirect URIs list every host). Required.
   */
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID as string,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
  },
  facebook: {
    clientId: process.env.FACEBOOK_CLIENT_ID as string,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET as string,
  },
} as const;
