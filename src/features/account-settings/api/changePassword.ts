"use client";
import { requestPasswordChange } from "./http/requestPasswordChange";

/**
 * Changes the password; this browser stays signed in, every other one is
 * signed out. Answers Better Auth's `{ data, error }`.
 */
export const changePassword = (currentPassword: string, newPassword: string) =>
  requestPasswordChange(currentPassword, newPassword);
