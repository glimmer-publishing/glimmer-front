import type { Metadata } from "next";
import SignUpView from "@/views/sign-up/ui/SignUpView";

/* The tab title; account screens are never indexed. */
export const metadata: Metadata = {
  title: "Реєстрація | Glimmer",
  robots: { index: false, follow: false },
};

/**
 * /register: the registration screen.
 */
export default function Page() {
  return <SignUpView />;
}
