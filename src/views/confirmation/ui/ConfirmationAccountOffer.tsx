"use client";

import { ROUTES } from "@/shared/config/routes";
import Link from "next/link";
import { useAccountSession } from "@/entities/account/hooks/useAccountSession";
import MainButton from "@/shared/ui/main-button/MainButton";

/**
 * The guest's invitation to create an account after ordering: this order
 * and every earlier one with the same email will appear in it. Hidden when
 * signed in.
 */
export default function ConfirmationAccountOffer() {
  const { isSignedIn } = useAccountSession();

  if (isSignedIn) return null;

  return (
    <div className="max-w-[540px] mt-10 mx-auto px-5 py-6 rounded-[16px] border border-main bg-white text-center">
      <p className="mb-2 text-[13px] lg:text-[16px] font-medium">
        Стежте за замовленням у кабінеті
      </p>
      <p className="mb-5 text-[12px] lg:text-[14px] font-light leading-[140%]">
        Створіть кабінет з поштою, яку вказали в замовленні: там буде статус
        цього замовлення, ТТН та вся ваша історія покупок.
      </p>
      <Link
        href={ROUTES.signUp}
        className="block w-[220px] mx-auto"
      >
        <MainButton className="h-[45px]">Створити кабінет</MainButton>
      </Link>
    </div>
  );
}
