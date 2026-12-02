import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SOCIAL_SIGN_IN_ENABLED } from "@/entities/account/model/constants";
import SignInFacebookEmailView from "@/views/sign-in/ui/SignInFacebookEmailView";

/* The tab title; account screens are never indexed. */
export const metadata: Metadata = {
  title: "Вхід через Facebook | Glimmer",
  robots: { index: false, follow: false },
};

/**
 * /login/facebook: the email step of a Facebook sign-in; 404 while social
 * sign-in is off.
 */
export default function Page() {
  if (!SOCIAL_SIGN_IN_ENABLED) notFound();
  return <SignInFacebookEmailView />;
}
