/* The URL hash that opens the review form on a product page. */
export const WRITE_REVIEW_HASH = "write-review";

/**
 * Whether Google and Facebook sign-in are offered. Off until OAuth is set
 * up: the buttons and /login/facebook stay in the code but render nothing
 * (the route answers 404).
 */
export const SOCIAL_SIGN_IN_ENABLED = false;

/* TanStack Query keys of the browser's account reads. */
export const ACCOUNT_QUERY_KEYS = {
  session: ["account", "session"],
  profile: ["account", "profile"],
} as const;

/* How long one tab trusts a session check before asking again. */
export const ACCOUNT_SESSION_STALE_MS = 5 * 60_000;

/* Seconds before a confirmation letter can be sent again. */
export const RESEND_COOLDOWN_SECONDS = 60;
