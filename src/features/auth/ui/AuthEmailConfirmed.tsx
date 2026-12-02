"use client";

import { ROUTES } from "@/shared/config/routes";
import { useEffect } from "react";
import Link from "next/link";
import {
  useAccountFlowStore,
  useSignedInHintStore,
} from "@/entities/account/model/store";
import MainButton from "@/shared/ui/main-button/MainButton";

/**
 * The page the confirmation link opens once it worked: the account is
 * active and signed in. Thanks the customer and leads to the cabinet.
 */
export default function AuthEmailConfirmed() {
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
      <Link href={ROUTES.accountOrders}>
        <MainButton className="h-[45px]">Перейти в кабінет</MainButton>
      </Link>
    </div>
  );
}
