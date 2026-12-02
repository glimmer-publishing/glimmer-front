"use server";
import { deleteCurrentUser } from "@/entities/account/api/deleteCurrentUser";
import { getCurrentAccount } from "@/entities/account/api/getCurrentAccount";
import { deleteCustomerOrders } from "@/entities/order/api/deleteCustomerOrders";

/* What deleteAccount answers. */
export type DeleteAccountResult =
  | { status: "ok" }
  | { status: "signedOut" }
  | { status: "error" };

/**
 * Deletes the signed-in account (with its sessions and saved details), then
 * our copies of its orders. KeyCRM keeps its own, so the same email
 * registering again sees its history again. Better Auth's sign-out cookie
 * comes back with the action's response.
 */
export async function deleteAccount(): Promise<DeleteAccountResult> {
  const account = await getCurrentAccount();
  if (account.state !== "signedIn") return { status: "signedOut" };

  try {
    await deleteCurrentUser();
  } catch (error) {
    console.error(`Deleting account ${account.user.id} failed:`, error);
    return { status: "error" };
  }

  try {
    await deleteCustomerOrders(account.user);
  } catch (error) {
    console.error(`Deleting orders of ${account.user.id} failed:`, error);
  }
  return { status: "ok" };
}
