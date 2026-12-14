"use client";
import type { SocialProvider } from "@/entities/account/model/types";
import { postSignInPath, safeNextPath } from "../lib/nextPath";
import { requestSocialSignIn } from "./http/requestSocialSignIn";

/**
 * Starts "Continue with Google / Facebook" from the current sign-in screen.
 * Success lands where the password sign-in would (postSignInPath); a
 * confirmation letter it sends goes on there after its landing. A failure
 * comes back to this screen with `?error=…`, keeping `?next=`. Answers
 * Better Auth's `{ data, error }` when the request itself fails.
 */
export const signInWithProvider = (provider: SocialProvider) => {
  const next = safeNextPath(window.location.search);
  const back = new URL(window.location.pathname, window.location.origin);
  if (next) back.searchParams.set("next", next);

  return requestSocialSignIn(
    provider,
    postSignInPath(),
    `${back.pathname}${back.search}`
  );
};
