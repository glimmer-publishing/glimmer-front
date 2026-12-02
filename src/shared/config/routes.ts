/**
 * Every path of the site, in one place, so a page can move by changing one
 * line. next-sitemap.config.js lists the sign-in and account paths to keep
 * them out of the sitemap: keep that list in sync.
 *
 * TODO: migrate the other routes here as well (home, catalog, product,
 * author, series, favorites, checkout, confirmation, the info and legal
 * pages, and the API routes the browser calls). Today they are string
 * literals at each link or built by their entity's helpers (categoryHref,
 * productHref).
 */
export const ROUTES = {
  /* Sign-in and registration. */
  signIn: "/login",
  facebookEmail: "/login/facebook",
  signUp: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  verifyEmail: "/verify-email",
  emailConfirmed: "/verify-email/confirmed",
  /**
   * Where the confirmation link lands after Better Auth verified it: pulls
   * the email's orders and seeds the saved details, then opens
   * emailConfirmed.
   */
  verificationLanding: "/api/account/verified",
  /* The account. */
  accountOrders: "/account/orders",
  accountProfile: "/account/profile",
} as const;
