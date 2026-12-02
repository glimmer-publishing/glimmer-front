"use client";
import { ROUTES } from "@/shared/config/routes";
import { requestPasswordResetLink } from "./http/requestPasswordResetLink";

/**
 * Asks for a reset letter whose link opens the reset form. Answers Better
 * Auth's `{ data, error }`, the same whether or not the account exists.
 */
export const sendPasswordResetLink = (email: string) =>
  requestPasswordResetLink(email.trim(), ROUTES.resetPassword);
