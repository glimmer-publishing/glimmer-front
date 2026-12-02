"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccountSession } from "@/entities/account/hooks/useAccountSession";
import { ROUTES } from "@/shared/config/routes";

/**
 * Sends a visitor whose session is confirmed away from the sign-in and
 * registration screens, to their orders.
 */
export const useRedirectSignedIn = () => {
  const router = useRouter();
  const { user } = useAccountSession();

  useEffect(() => {
    if (user) router.replace(ROUTES.accountOrders);
  }, [user, router]);
};
