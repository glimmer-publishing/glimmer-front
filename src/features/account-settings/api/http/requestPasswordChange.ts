"use client";
import { authClient } from "@/shared/api/auth/client";

/**
 * POST /api/auth/change-password, signing out every other session. Answers
 * `{ data, error }`, never throws.
 */
export const requestPasswordChange = (
  currentPassword: string,
  newPassword: string
) =>
  authClient.changePassword({
    currentPassword,
    newPassword,
    revokeOtherSessions: true,
  });
