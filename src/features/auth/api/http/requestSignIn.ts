"use client";
import { authClient } from "@/shared/api/auth/client";

/* POST /api/auth/sign-in/email. Answers `{ data, error }`, never throws. */
export const requestSignIn = (email: string, password: string) =>
  authClient.signIn.email({ email, password });
