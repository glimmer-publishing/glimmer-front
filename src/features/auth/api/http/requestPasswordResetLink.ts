"use client";
import { authClient } from "@/shared/api/auth/client";

/**
 * POST /api/auth/request-password-reset; the letter's link lands on
 * `redirectTo`. Answers `{ data, error }`, never throws.
 */
export const requestPasswordResetLink = (email: string, redirectTo: string) =>
  authClient.requestPasswordReset({ email, redirectTo });
