"use client";
import { requestSignIn } from "./http/requestSignIn";

/* Signs in with email and password; answers Better Auth's `{ data, error }`. */
export const signIn = (email: string, password: string) =>
  requestSignIn(email.trim(), password);
