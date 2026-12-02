"use client";

import { ROUTES } from "@/shared/config/routes";
import { useRouter } from "next/navigation";
import { SOCIAL_SIGN_IN_ENABLED } from "@/entities/account/model/constants";
import { useSignedInHintStore } from "@/entities/account/model/store";
import { signInWithGoogle } from "../api/signInWithGoogle";
import FacebookIcon from "@/shared/ui/icons/FacebookIcon";
import GoogleIcon from "@/shared/ui/icons/GoogleIcon";

/**
 * "Continue with Google / Facebook" and the "or" divider above the email
 * form. Renders nothing while SOCIAL_SIGN_IN_ENABLED is off: neither
 * provider is configured yet. Facebook goes to the screen that asks for an
 * email first, since Facebook may share none.
 */
export default function AuthSocialButtons() {
  const router = useRouter();
  const setSignedIn = useSignedInHintStore((state) => state.setSignedIn);

  if (!SOCIAL_SIGN_IN_ENABLED) return null;

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        className="cursor-pointer flex items-center justify-center gap-3 w-full h-[45px] px-4 rounded-full border border-gray bg-white text-[12px] lg:text-[14px] font-medium xl:hover:border-main focus-visible:border-main active:scale-[98%] transition duration-300 ease-in-out"
        onClick={() => {
          /* Set before the page is left; cleared if Google is abandoned. */
          setSignedIn(true);
          void signInWithGoogle();
        }}
      >
        <GoogleIcon className="size-5" />
        Продовжити з Google
      </button>
      <button
        type="button"
        className="cursor-pointer flex items-center justify-center gap-3 w-full h-[45px] px-4 rounded-full border border-gray bg-white text-[12px] lg:text-[14px] font-medium xl:hover:border-main focus-visible:border-main active:scale-[98%] transition duration-300 ease-in-out"
        onClick={() => router.push(ROUTES.facebookEmail)}
      >
        <FacebookIcon className="size-6 text-[#1877F2]" />
        Продовжити з Facebook
      </button>
      <div className="flex items-center gap-3 my-3 text-[11px] lg:text-[12px] text-placeholder">
        <span className="flex-1 h-px bg-gray" />
        або через пошту
        <span className="flex-1 h-px bg-gray" />
      </div>
    </div>
  );
}
