import type { Metadata } from "next";
import AccountOrdersView from "@/views/account-orders/ui/AccountOrdersView";

/* The tab title; account screens are never indexed. */
export const metadata: Metadata = {
  title: "Мої замовлення | Glimmer",
  robots: { index: false, follow: false },
};

/**
 * /account/orders: the customer's order history.
 */
export default function Page() {
  return <AccountOrdersView />;
}
