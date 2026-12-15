import "server-only";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import type { SocialProviders } from "better-auth/social-providers";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { after } from "next/server";
import { db } from "@/shared/api/db/client";
import * as schema from "@/shared/api/db/schema";
import { publicEnv } from "@/shared/config/env";
import { serverEnv } from "@/shared/config/serverEnv";
import { deleteUnverifiedUser } from "../db/deleteUnverifiedUser";
import { selectVerifiedUserByEmail } from "../db/selectVerifiedUserByEmail";
import { sendResetPasswordLetter } from "../email/sendResetPasswordLetter";
import { sendVerificationLetter } from "../email/sendVerificationLetter";
import { toVerificationLandingLink } from "../../lib/verificationLink";
import { PASSWORD_LENGTH } from "@/shared/lib/form/fields";
import { ROUTES } from "@/shared/config/routes";
import type { SocialProvider } from "../../model/types";
import { ACCOUNT_EXISTS_CODE } from "../../model/constants";

/**
 * Accounts: Better Auth with email and password, Google and Facebook, over
 * the Neon database. The configured instance is this
 * slice's client for its own auth system: the repositories in this folder
 * call it, and route handlers reach it only through the authRouteHandlers
 * service.
 */

/* Seconds. */
const HOUR = 60 * 60;
const DAY = 24 * HOUR;

/* The Better Auth instance. */
export const auth = betterAuth({
  /* The canonical origin: links in letters and the cookie's site. */
  baseURL: serverEnv.betterAuthUrl,
  secret: serverEnv.betterAuthSecret,
  trustedOrigins: [serverEnv.betterAuthUrl, publicEnv.siteUrl].filter(
    (value): value is string => !!value
  ),
  database: drizzleAdapter(db, { provider: "pg", schema }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: PASSWORD_LENGTH.min,
    maxPasswordLength: PASSWORD_LENGTH.max,
    revokeSessionsOnPasswordReset: true,
    resetPasswordTokenExpiresIn: HOUR,
    sendResetPassword: async ({ user, url }) => {
      await sendResetPasswordLetter(user.email, url);
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: false,
    autoSignInAfterVerification: true,
    expiresIn: DAY,
    sendVerificationEmail: async ({ user, url }) => {
      await sendVerificationLetter(user.email, toVerificationLandingLink(url));
    },
  },
  /**
   * "Continue with Google / Facebook". Neither gives a session to an email
   * that is not confirmed: a new account whose provider does not vouch for
   * its email (Facebook never does) gets our confirmation letter first, the
   * same as a password sign-up. An existing account is joined only when
   * the provider vouches for the email and the account's own email is
   * confirmed (Better Auth's defaults), so Google joins it and Facebook asks
   * the customer to sign in the way they registered. The account's name is
   * the first name, as the profile form saves it. `satisfies` keeps the
   * providers here and the SocialProvider type the same list.
   */
  socialProviders: {
    google: {
      clientId: serverEnv.google.clientId,
      clientSecret: serverEnv.google.clientSecret,
      prompt: "select_account",
      requireEmailVerification: true,
      mapProfileToUser: (profile) => ({ name: profile.given_name ?? "" }),
    },
    facebook: {
      clientId: serverEnv.facebook.clientId,
      clientSecret: serverEnv.facebook.clientSecret,
      requireEmailVerification: true,
      mapProfileToUser: (profile) => ({
        name: profile.name?.split(/\s+/)[0] ?? "",
      }),
    },
  } satisfies SocialProviders & Record<SocialProvider, unknown>,
  user: {
    /**
     * Deleting goes through features/account-settings' deleteAccount, which
     * also removes the account's order copies (the order entity's job).
     */
    deleteUser: { enabled: true },
  },
  session: {
    expiresIn: 30 * DAY,
    updateAge: DAY,
    /**
     * Any signed-in session may delete its account after the confirmation
     * modal, however old: no password, no "sign in again". Better Auth
     * otherwise refuses deletion from a session older than a day.
     */
    freshAge: 0,
  },
  /**
   * Off: abuse of /api/auth is limited per IP by Vercel's firewall (a WAF
   * rule on /api/auth), before any function runs. Better Auth's own limiter
   * would add a database write to every auth request, session checks
   * included.
   */
  rateLimit: { enabled: false },
  /**
   * OAuth callback failures that cannot return to the screen they started
   * from (a refreshed or replayed callback) go to sign-in with `?error=`,
   * not Better Auth's own English page.
   */
  onAPIError: { errorURL: ROUTES.signIn },
  advanced: {
    ipAddress: {
      /* Set by Vercel itself, never by the client. */
      ipAddressHeaders: ["x-vercel-forwarded-for", "x-real-ip"],
    },
    /**
     * Letters are sent after the response. Otherwise a request for an
     * existing account would wait for Resend and one for an unknown email
     * would not, and the timing would tell who is registered.
     */
    backgroundTasks: { handler: (task) => after(task) },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      const body = ctx.body as { email?: unknown } | undefined;

      if (ctx.path === "/sign-up/email" && typeof body?.email === "string") {
        /**
         * An email with a confirmed account is told so at once, so the
         * customer goes to sign in (the owner's decision, 2026-12-15: this
         * reveals that the email is registered).
         */
        if (await selectVerifiedUserByEmail(body.email)) {
          throw new APIError("UNPROCESSABLE_ENTITY", {
            code: ACCOUNT_EXISTS_CODE,
            message: "An account with this email already exists",
          });
        }

        /**
         * Without this, whoever registered the address first (and never
         * confirmed it) keeps their password, and the real owner's
         * confirmation would activate an account a stranger can sign in to.
         * An unconfirmed account has nothing worth keeping.
         */
        await deleteUnverifiedUser(body.email);
      }
    }),
  },
  plugins: [nextCookies()],
});
