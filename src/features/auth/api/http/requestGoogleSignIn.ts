"use client";
import { authClient } from "@/shared/api/auth/client";

/* Starts Google sign-in; Google sends the customer back to `callbackURL`. */
export const requestGoogleSignIn = (callbackURL: string) =>
  authClient.signIn.social({ provider: "google", callbackURL });
