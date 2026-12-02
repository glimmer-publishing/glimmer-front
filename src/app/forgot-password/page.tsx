import type { Metadata } from "next";
import ForgotPasswordView from "@/views/forgot-password/ui/ForgotPasswordView";

/* The tab title; account screens are never indexed. */
export const metadata: Metadata = {
  title: "Відновлення пароля | Glimmer",
  robots: { index: false, follow: false },
};

/**
 * /forgot-password: asks for the email a reset link goes to.
 */
export default function Page() {
  return <ForgotPasswordView />;
}
