"use client";
import { authClient } from "@/shared/api/auth/client";

/**
 * POST /api/auth/sign-up/email; the confirmation letter links back through
 * `callbackURL`. Answers `{ data, error }`, never throws.
 */
export const requestSignUp = (
  email: string,
  password: string,
  callbackURL: string
) => authClient.signUp.email({ email, password, name: "", callbackURL });
