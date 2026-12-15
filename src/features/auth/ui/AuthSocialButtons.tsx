"use client";

import { ReactNode, Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ROUTES } from "@/shared/config/routes";
import {
  saveSignedInHintForNextPage,
  useAccountFlowStore,
  useSignedInHintStore,
} from "@/entities/account/model/store";
import type { SocialProvider } from "@/entities/account/model/types";
import { signInWithProvider } from "../api/signInWithProvider";
import { authErrorMessage, socialSignInErrorMessage } from "../lib/authErrors";
import FacebookIcon from "@/shared/ui/icons/FacebookIcon";
import GoogleIcon from "@/shared/ui/icons/GoogleIcon";
import AuthFormError from "./AuthFormError";
import AuthTextLink from "./AuthTextLink";

/**
 * "Continue with Google / Facebook" and the "or" divider above the email
 * form. The registration screen carries the consent line (AuthSignUpForm).
 * Both buttons wait while one sign-in starts, so two can never race.
 * The signed-in hint is saved for the page the provider returns to (see
 * saveSignedInHintForNextPage). Shows why the last attempt came back
 * without signing in.
 */
export default function AuthSocialButtons() {
  const setSignedIn = useSignedInHintStore((state) => state.setSignedIn);
  const [isStarting, setIsStarting] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);

  /* Back from the provider can restore this page as it was left. */
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setIsStarting(false);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const start = async (provider: SocialProvider) => {
    setRequestError(null);
    setIsStarting(true);
    saveSignedInHintForNextPage();
    const { error } = await signInWithProvider(provider);
    if (!error) return;

    setSignedIn(false);
    setIsStarting(false);
    setRequestError(authErrorMessage(error));
  };

  return (
    <div className="flex flex-col gap-3">
      <AuthFormError message={requestError} />
      {/* useSearchParams needs a boundary on a static page. */}
      <Suspense>
        <AuthSocialReturnError />
      </Suspense>
      <AuthSocialButton
        isDisabled={isStarting}
        onClick={() => void start("google")}
      >
        <GoogleIcon className="size-5" />
        Продовжити з Google
      </AuthSocialButton>
      <AuthSocialButton
        isDisabled={isStarting}
        onClick={() => void start("facebook")}
      >
        <FacebookIcon className="size-6 text-[#1877F2]" />
        Продовжити з Facebook
      </AuthSocialButton>
      <div className="flex items-center gap-3 my-3 text-[11px] lg:text-[12px] text-placeholder">
        <span className="flex-1 h-px bg-gray" />
        або через пошту
        <span className="flex-1 h-px bg-gray" />
      </div>
    </div>
  );
}

type AuthSocialButtonProps = {
  /* The icon and the label. */
  children: ReactNode;
  /* True while a sign-in is starting. */
  isDisabled: boolean;
  onClick: () => void;
};

/* One provider's button. */
function AuthSocialButton({
  children,
  isDisabled,
  onClick,
}: AuthSocialButtonProps) {
  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      className="cursor-pointer flex items-center justify-center gap-3 w-full h-[45px] px-4 rounded-full border border-gray bg-white text-[12px] lg:text-[14px] font-medium xl:hover:border-main focus-visible:border-main active:scale-[98%] disabled:opacity-60 disabled:cursor-default transition duration-300 ease-in-out"
    >
      {children}
    </button>
  );
}

/**
 * Why the provider sent the customer back here without signing in, from
 * `?error=`, with the way out each case has. An unconfirmed email goes on
 * to the confirmation screen, as a password sign-up does (the letter is
 * already sent); an email that already has a cabinet gets resetting the
 * password, or registering again when the registration was never finished.
 */
function AuthSocialReturnError() {
  const router = useRouter();
  const setPendingEmail = useAccountFlowStore((state) => state.setPendingEmail);
  const error = useSearchParams().get("error");
  const isUnconfirmed = error === "email_not_verified";

  useEffect(() => {
    if (!isUnconfirmed) return;
    setPendingEmail(null, "social");
    router.replace(ROUTES.verifyEmail);
  }, [isUnconfirmed, setPendingEmail, router]);

  const message = !isUnconfirmed && error && socialSignInErrorMessage(error);
  if (!message) return null;

  return (
    <div className="flex flex-col gap-2 text-center text-[12px] lg:text-[13px]">
      <AuthFormError message={message} />
      {error === "account_not_linked" && (
        <>
          <p>
            Забули пароль?{" "}
            <AuthTextLink href={ROUTES.forgotPassword}>
              Відновити пароль
            </AuthTextLink>
          </p>
          <p>
            Не завершили реєстрацію?{" "}
            <AuthTextLink href={ROUTES.signUp}>
              Зареєструватися знову
            </AuthTextLink>
          </p>
        </>
      )}
    </div>
  );
}
