import "server-only";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { after } from "next/server";
import { db } from "@/shared/api/db/client";
import * as schema from "@/shared/api/db/schema";
import { publicEnv } from "@/shared/config/env";
import { serverEnv } from "@/shared/config/serverEnv";
import { deleteUnverifiedUser } from "../db/deleteUnverifiedUser";
import { sendResetPasswordLetter } from "../email/sendResetPasswordLetter";
import { sendVerificationLetter } from "../email/sendVerificationLetter";
import { PASSWORD_LENGTH } from "@/shared/lib/form/fields";

/**
 * Accounts: Better Auth with email and password over the Neon database. The
 * configured instance is this slice's client for its own auth system: the
 * repositories in this folder call it, and route handlers reach it only
 * through the authRouteHandlers service.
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
      await sendVerificationLetter(user.email, url);
    },
  },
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

      /**
       * Without this, whoever registered the address first (and never
       * confirmed it) keeps their password, and the real owner's
       * confirmation would activate an account a stranger can sign in to.
       * An unconfirmed account has nothing worth keeping.
       */
      if (ctx.path === "/sign-up/email" && typeof body?.email === "string") {
        await deleteUnverifiedUser(body.email);
      }
    }),
  },
  plugins: [nextCookies()],
});
