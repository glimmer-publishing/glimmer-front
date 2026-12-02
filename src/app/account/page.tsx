import { ROUTES } from "@/shared/config/routes";
import { redirect } from "next/navigation";

/**
 * /account: opens the order history.
 */
export default function AccountPage() {
  redirect(ROUTES.accountOrders);
}
