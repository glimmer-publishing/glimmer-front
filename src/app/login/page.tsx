import type { Metadata } from "next";
import SignInView from "@/views/sign-in/ui/SignInView";

/* The tab title; account screens are never indexed. */
export const metadata: Metadata = {
  title: "Вхід | Glimmer",
  robots: { index: false, follow: false },
};

/**
 * /login: the sign-in screen.
 */
export default function Page() {
  return <SignInView />;
}
