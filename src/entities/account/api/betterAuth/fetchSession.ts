import "server-only";
import { headers } from "next/headers";
import type { CurrentAccount } from "../../model/types";
import { auth } from "./auth";

/**
 * The visitor's account from the request cookies. Reads headers(), so the
 * calling route becomes dynamic.
 */
export const fetchSession = async (): Promise<CurrentAccount> => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { state: "signedOut" };
  if (!session.user.emailVerified) {
    return { state: "unverified", email: session.user.email };
  }
  return {
    state: "signedIn",
    user: {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
    },
  };
};
