"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccountSession } from "@/entities/account/hooks/useAccountSession";
import { postSignInPath } from "../lib/nextPath";

/**
 * Sends a visitor whose session is confirmed away from the sign-in,
 * registration and confirm-your-email screens: to `?next=` when it is safe, else to their orders.
 * The same target the sign-in form goes to, so the two never disagree
 * right after a sign-in.
 */
export const useRedirectSignedIn = () => {
  const router = useRouter();
  const { user } = useAccountSession();

  useEffect(() => {
    if (!user) return;
    router.replace(postSignInPath());
  }, [user, router]);
};
