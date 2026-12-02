/**
 * An email as accounts and orders compare it: trimmed and lower-cased.
 * Better Auth stores account emails lower-cased; the order mirror stores
 * every order's email this way too.
 */
export const normalizeEmail = (email: string | null | undefined) =>
  (email ?? "").trim().toLowerCase();
