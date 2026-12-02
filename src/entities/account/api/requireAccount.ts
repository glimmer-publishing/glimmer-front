import "server-only";
import { redirect } from "next/navigation";
import { ROUTES } from "@/shared/config/routes";
import type { AccountUser } from "../model/types";
import { getCurrentAccount } from "./getCurrentAccount";

/**
 * The signed-in account for an /account page. Redirects a signed-out
 * visitor to sign-in (back to `path` after) and an unconfirmed one to the
 * verify screen.
 */
export const requireAccount = async (path: string): Promise<AccountUser> => {
  const account = await getCurrentAccount();
  switch (account.state) {
    case "signedOut":
      redirect(`${ROUTES.signIn}?next=${encodeURIComponent(path)}`);
    case "unverified":
      redirect(ROUTES.verifyEmail);
    case "signedIn":
      return account.user;
  }
};
