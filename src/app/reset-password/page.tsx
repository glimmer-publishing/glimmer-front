import type { Metadata } from "next";
import ResetPasswordView from "@/views/reset-password/ui/ResetPasswordView";

/* The tab title; account screens are never indexed. */
export const metadata: Metadata = {
  title: "Новий пароль | Glimmer",
  robots: { index: false, follow: false },
};

/**
 * /reset-password: sets a new password from the reset link.
 */
export default function Page() {
  return <ResetPasswordView />;
}
