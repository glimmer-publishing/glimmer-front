"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSignedInHintStore } from "@/entities/account/model/store";
import { signOut } from "../api/signOut";

/**
 * The account menu's "Вийти": ends the session and goes to the home page.
 */
export default function AuthSignOut() {
  const router = useRouter();
  const setSignedIn = useSignedInHintStore((state) => state.setSignedIn);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleClick = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
      setSignedIn(false);
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <button
      type="button"
      disabled={isSigningOut}
      onClick={handleClick}
      className="cursor-pointer whitespace-nowrap px-4 py-2.5 rounded-full text-[12px] lg:text-[15px] text-placeholder xl:hover:text-black focus-visible:text-black disabled:opacity-60 transition duration-300 ease-in-out"
    >
      Вийти
    </button>
  );
}
