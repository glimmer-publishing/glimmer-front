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
 * The header's account entry, to the account once signed in and to sign-in
 * before. The header renders it twice and each copy shows at its own
 * breakpoint: below lg an icon, from lg up a pill with «Кабінет» or
 * «Увійти». The state is read in the browser, so pages stay static; a
 * visitor who never signed in here makes no request for it.
 */
export default function HeaderAccount({ placement }: HeaderAccountProps) {
  const { isSignedIn } = useAccountSession();
  const href = isSignedIn ? ROUTES.accountOrders : ROUTES.signIn;
  const label = isSignedIn ? "Кабінет" : "Увійти";

  if (placement === "end") {
    return (
      <Link
        href={href}
        className="hidden lg:flex items-center h-10 px-5 rounded-full bg-white/10 text-white text-[15px] font-medium whitespace-nowrap xl:hover:bg-white/20 focus-visible:bg-white/20 active:bg-white/20 transition duration-300 ease-in-out"
      >
        {label}
      </Link>
    );
  }

  return (
    <Link href={href} aria-label={label} className="group lg:hidden">
      <UserIcon className="text-white xl:group-hover:text-main group-active:text-main group-focus-visible:text-main transition duration-300 ease-in-out" />
    </Link>
  );
}
