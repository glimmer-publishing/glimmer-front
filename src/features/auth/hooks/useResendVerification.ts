"use client";
import { useEffect, useState } from "react";
import { RESEND_COOLDOWN_SECONDS } from "@/entities/account/model/constants";
import { resendVerificationEmail } from "../api/resendVerificationEmail";
import { authErrorMessage } from "../lib/authErrors";

/**
 * Re-sends the confirmation letter, with a cooldown between sends. The
 * cooldown starts running at once when `startCooling` is set (a letter was
 * just sent). The server answers the same whether or not the email has an
 * unconfirmed account, so nothing about the account is revealed.
 */
export const useResendVerification = (startCooling: boolean) => {
  const [secondsLeft, setSecondsLeft] = useState(
    startCooling ? RESEND_COOLDOWN_SECONDS : 0
  );
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((left) => left - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  /* Sends the letter to `email`; true when the server accepted it. */
  const resend = async (email: string) => {
    setIsSending(true);
    setError(null);
    const { error: sendError } = await resendVerificationEmail(email);
    setIsSending(false);

    if (sendError) {
      setError(authErrorMessage(sendError));
      return false;
    }
    setSecondsLeft(RESEND_COOLDOWN_SECONDS);
    return true;
  };

  return { resend, secondsLeft, isSending, error };
};
