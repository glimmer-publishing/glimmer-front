"use client";
import type { AccountUser } from "../../model/types";

/**
 * The signed-in, verified account from GET /api/auth/get-session, or null.
 * Better Auth's browser client is imported on first use, so pages whose
 * visitors never signed in (the header is on every page) do not download
 * it. Throws on a network or server error.
 */
export const fetchSessionUser = async (): Promise<AccountUser | null> => {
  const { authClient } = await import("@/shared/api/auth/client");
  const { data, error } = await authClient.getSession();
  if (error) throw new Error(`Session check failed: ${error.status}`);
  if (!data?.user?.emailVerified) return null;
  return { id: data.user.id, email: data.user.email, name: data.user.name };
};
