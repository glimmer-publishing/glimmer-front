/* The URL hash that opens the review form on a product page. */
export const WRITE_REVIEW_HASH = "write-review";

/* TanStack Query keys of the browser's account reads. */
export const ACCOUNT_QUERY_KEYS = {
  session: ["account", "session"],
  profile: ["account", "profile"],
} as const;

/* How long one tab trusts a session check before asking again. */
export const ACCOUNT_SESSION_STALE_MS = 5 * 60_000;

/**
 * The error code sign-up answers for an email that already has a confirmed
 * account; the registration form turns it into "go to sign in".
 */
export const ACCOUNT_EXISTS_CODE = "ACCOUNT_EXISTS";

/* Seconds before a confirmation letter can be sent again. */
export const RESEND_COOLDOWN_SECONDS = 60;
