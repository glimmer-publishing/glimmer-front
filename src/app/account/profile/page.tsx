import type { Metadata } from "next";
import AccountProfileView from "@/views/account-profile/ui/AccountProfileView";

/* The tab title; account screens are never indexed. */
export const metadata: Metadata = {
  title: "Мої дані | Glimmer",
  robots: { index: false, follow: false },
};

/**
 * /account/profile: the saved checkout details and the password.
 */
export default function Page() {
  return <AccountProfileView />;
}
