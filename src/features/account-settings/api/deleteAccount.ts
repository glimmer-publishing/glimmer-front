"use server";
import { deleteCurrentUser } from "@/entities/account/api/deleteCurrentUser";
import { getCurrentAccount } from "@/entities/account/api/getCurrentAccount";
import { deleteCustomerOrders } from "@/entities/order/api/deleteCustomerOrders";

/* What deleteAccount answers. */
export type DeleteAccountResult =
  { status: "ok" } | { status: "signedOut" } | { status: "error" };

/**
 * Deletes our copies of the signed-in account's orders, then the account
 * (with its sessions and saved details). Orders go first: deleting the user
 * clears `user_id` on its orders, after which those placed under another
 * email could no longer be found. KeyCRM keeps its own, so the same email
 * registering again sees its history again. Better Auth's sign-out cookie
 * comes back with the action's response. The only way to delete an account:
 * Better Auth's own /delete-user is closed (authRouteHandlers).
 */
export async function deleteAccount(): Promise<DeleteAccountResult> {
  const account = await getCurrentAccount();
  if (account.state !== "signedIn") return { status: "signedOut" };

  try {
    await deleteCustomerOrders(account.user);
    await deleteCurrentUser();
  } catch (error) {
    console.error(`Deleting account ${account.user.id} failed:`, error);
    return { status: "error" };
  }
  return { status: "ok" };
}
