"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccountSession } from "@/entities/account/hooks/useAccountSession";
import { ROUTES } from "@/shared/config/routes";
import { safeNextPath } from "../lib/authErrors";

/**
 * Sends a visitor whose session is confirmed away from the sign-in and
 * registration screens: to `?next=` when it is safe, else to their orders.
 * The same target the sign-in form goes to, so the two never disagree
 * right after a sign-in.
 */
export const useRedirectSignedIn = () => {
  const router = useRouter();
  const { user } = useAccountSession();

  useEffect(() => {
    if (!user) return;
    router.replace(
      safeNextPath(window.location.search) ?? ROUTES.accountOrders
    );
  }, [user, router]);
};
