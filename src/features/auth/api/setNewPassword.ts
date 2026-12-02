"use client";
import { requestNewPassword } from "./http/requestNewPassword";

/**
 * Sets a new password from the reset letter's token. Every session ends on
 * success, this browser's too. Answers Better Auth's `{ data, error }`.
 */
export const setNewPassword = (token: string, newPassword: string) =>
  requestNewPassword(token, newPassword);
