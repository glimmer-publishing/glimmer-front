"use client";
import { authClient } from "@/shared/api/auth/client";

/* POST /api/auth/reset-password with the letter's token. Answers `{ data, error }`. */
export const requestNewPassword = (token: string, newPassword: string) =>
  authClient.resetPassword({ token, newPassword });
