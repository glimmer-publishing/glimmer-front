"use client";
import type { SocialProvider } from "@/entities/account/model/types";
import { authClient } from "@/shared/api/auth/client";

/**
 * POST /api/auth/sign-in/social, then off to the provider. It sends the
 * customer back to `callbackURL`, or to `errorCallbackURL` with `?error=…`.
 * Answers `{ data, error }` when the request itself fails, never throws.
 */
export const requestSocialSignIn = (
  provider: SocialProvider,
  callbackURL: string,
  errorCallbackURL: string
) => authClient.signIn.social({ provider, callbackURL, errorCallbackURL });
