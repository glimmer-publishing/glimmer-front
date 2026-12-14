"use client";

import { ROUTES } from "@/shared/config/routes";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  useAccountFlowStore,
  useSignedInHintStore,
} from "@/entities/account/model/store";
import MainButton from "@/shared/ui/main-button/MainButton";
import { sameSitePath } from "../lib/nextPath";

type AuthEmailConfirmedProps = {
  /**
   * Where a Google or Facebook sign-up was headed (unchecked, from the
   * URL); the cabinet when absent or not on this site.
   */
  next: string | null;
};

/**
 * The page the confirmation link opens once it worked: the account is
 * active and signed in. Thanks the customer and leads on to the cabinet,
 * or to where their sign-in was headed.
 */
export default function AuthEmailConfirmed({ next }: AuthEmailConfirmedProps) {
  const router = useRouter();
  const setPendingEmail = useAccountFlowStore((state) => state.setPendingEmail);
  const setSignedIn = useSignedInHintStore((state) => state.setSignedIn);

  /* The link signed the customer in: let the header know. */
  useEffect(() => {
    setSignedIn(true);
    setPendingEmail(null);
  }, [setSignedIn, setPendingEmail]);

  return (
    <div className="flex flex-col gap-5 text-center">
      <p className="text-[12px] lg:text-[14px] leading-[140%]">
        Дякуємо! Пошту підтверджено, ваш кабінет готовий.
      </p>
      <MainButton
        className="h-[45px]"
        onClick={() => router.push(sameSitePath(next) ?? ROUTES.accountOrders)}
      >
        {!next || next.startsWith("/account")
          ? "Перейти в кабінет"
          : "Продовжити"}
      </MainButton>
    </div>
  );
}
