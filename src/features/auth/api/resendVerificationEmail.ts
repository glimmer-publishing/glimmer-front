"use client";
import { ROUTES } from "@/shared/config/routes";
import { requestVerificationEmail } from "./http/requestVerificationEmail";

/**
 * Sends a new confirmation letter, linking through
 * ROUTES.verificationLanding. Answers Better Auth's `{ data, error }`.
 */
export const resendVerificationEmail = (email: string) =>
  requestVerificationEmail(email.trim(), ROUTES.verificationLanding);
