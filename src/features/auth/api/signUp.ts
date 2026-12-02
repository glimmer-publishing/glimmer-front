"use client";
import { ROUTES } from "@/shared/config/routes";
import { requestSignUp } from "./http/requestSignUp";

/**
 * Registers with email and password; the confirmation letter's link goes
 * through ROUTES.verificationLanding. Answers Better Auth's `{ data, error }`.
 */
export const signUp = (email: string, password: string) =>
  requestSignUp(email.trim(), password, ROUTES.verificationLanding);
