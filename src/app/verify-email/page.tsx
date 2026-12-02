import type { Metadata } from "next";
import VerifyEmailView from "@/views/verify-email/ui/VerifyEmailView";

/* The tab title; account screens are never indexed. */
export const metadata: Metadata = {
  title: "Підтвердіть пошту | Glimmer",
  robots: { index: false, follow: false },
};

/**
 * /verify-email: what an unconfirmed account sees.
 */
export default function Page() {
  return <VerifyEmailView />;
}
