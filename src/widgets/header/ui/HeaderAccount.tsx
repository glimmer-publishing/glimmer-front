"use client";

import { ROUTES } from "@/shared/config/routes";
import Link from "next/link";
import { useAccountSession } from "@/entities/account/hooks/useAccountSession";
import UserIcon from "@/shared/ui/icons/UserIcon";

type HeaderAccountProps = {
  /**
   * Where this copy sits: "start", first of the icons below lg, or "end",
   * last of them from lg up, where the burger is hidden.
   */
  placement: "start" | "end";
};

/**
 * The header's account icon, to the account once signed in and to sign-in
 * before. The header renders it twice and each copy shows at its own
 * breakpoint. The state is read in the browser, so pages stay static; a
 * visitor who never signed in here makes no request for it.
 */
export default function HeaderAccount({ placement }: HeaderAccountProps) {
  const { isSignedIn } = useAccountSession();
  const href = isSignedIn ? ROUTES.accountOrders : ROUTES.signIn;

  return (
    <Link
      href={href}
      aria-label={isSignedIn ? "Кабінет" : "Увійти"}
      className={`group ${placement === "start" ? "lg:hidden" : "hidden lg:block"}`}
    >
      <UserIcon className="text-white xl:group-hover:text-main group-active:text-main group-focus-visible:text-main transition duration-300 ease-in-out" />
    </Link>
  );
}
