"use client";
import { authClient } from "@/shared/api/auth/client";

/* POST /api/auth/send-verification-email. Answers `{ data, error }`. */
export const requestVerificationEmail = (email: string, callbackURL: string) =>
  authClient.sendVerificationEmail({ email, callbackURL });
