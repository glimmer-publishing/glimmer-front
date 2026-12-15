"use client";

import { ROUTES } from "@/shared/config/routes";
import { useEffect } from "react";
import {
  rehydrateAccountStores,
  useAccountFlowStore,
  type PendingReason,
} from "@/entities/account/model/store";
import MainButton from "@/shared/ui/main-button/MainButton";
import { useRedirectSignedIn } from "../hooks/useRedirectSignedIn";
import { useResendVerification } from "../hooks/useResendVerification";
import AuthFormError from "./AuthFormError";
import AuthResendForm from "./AuthResendForm";
import AuthTextLink from "./AuthTextLink";

/**
 * What an unconfirmed account sees: right after sign-up, where the letter
 * went, with "send again" after a cooldown; after a sign-in attempt, that
 * the email is not confirmed yet, with "send" at once (nothing was sent).
 * Back from Google or Facebook, the letter went to the profile's email,
 * which we do not know here, so a resend asks for it. Opened without a
 * known address (a new tab), it asks for the email. A signed-in visitor
 * (only a confirmed email has a session) is sent on, as from sign-in.
 */
export default function AuthVerifyEmail() {
  const { pendingEmail, pendingReason, hydrated } = useAccountFlowStore();

  useEffect(rehydrateAccountStores, []);
  useRedirectSignedIn();

  if (!hydrated) return null;
  if (!pendingEmail && pendingReason === "social") {
    return (
      <AuthResendForm
        intro="Ми надіслали лист на пошту з вашого профілю. Перейдіть за посиланням у ньому, щоб активувати кабінет."
        note="Посилання діє 24 години. Лист не прийшов? Перевірте папку «Спам» або вкажіть пошту з профілю, і ми надішлемо його ще раз."
      />
    );
  }
  if (!pendingEmail) return <AuthResendForm />;

  return (
    <AuthVerifyEmailPending
      email={pendingEmail}
      reason={pendingReason ?? "signUp"}
    />
  );
}

type AuthVerifyEmailPendingProps = {
  /* The unconfirmed account's email. */
  email: string;
  /* Whether a letter was just sent. */
  reason: PendingReason;
};

/* The message and the resend button for a known email. */
function AuthVerifyEmailPending({
  email,
  reason,
}: AuthVerifyEmailPendingProps) {
  const wasSent = reason === "signUp";
  const { resend, secondsLeft, isSending, error } =
    useResendVerification(wasSent);

  return (
    <div className="flex flex-col gap-5 text-center">
      {wasSent ? (
        <p className="text-[12px] lg:text-[14px] leading-[140%]">
          Ми надіслали лист на{" "}
          <span className="font-semibold break-all">{email}</span>. Перейдіть за
          посиланням у ньому, щоб активувати кабінет. Посилання діє 24 години.
        </p>
      ) : (
        <p className="text-[12px] lg:text-[14px] leading-[140%]">
          Пошту <span className="font-semibold break-all">{email}</span> ще не
          підтверджено. Надішліть лист і перейдіть за посиланням у ньому, щоб
          активувати кабінет.
        </p>
      )}
      <AuthFormError message={error} />
      <MainButton
        variant="bordered"
        className="h-[45px]"
        disabled={secondsLeft > 0 || isSending}
        isLoading={isSending}
        loadingText="Надсилання..."
        onClick={() => resend(email)}
      >
        {secondsLeft > 0
          ? `Надіслати ще раз через ${secondsLeft} с`
          : wasSent
            ? "Надіслати лист ще раз"
            : "Надіслати лист"}
      </MainButton>
      <p className="-mt-2 text-[11px] lg:text-[12px] leading-[140%] text-placeholder">
        Не бачите листа? Перевірте папку «Спам» або надішліть його ще раз.
      </p>
      <p className="text-[12px] lg:text-[13px]">
        Помилились у пошті?{" "}
        <AuthTextLink href={ROUTES.signUp}>Змінити</AuthTextLink>
      </p>
    </div>
  );
}
