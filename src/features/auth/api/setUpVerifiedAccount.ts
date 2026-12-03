import "server-only";
import { markOrdersSynced } from "@/entities/account/api/markOrdersSynced";
import { seedAccountProfile } from "@/entities/account/api/seedAccountProfile";
import type { AccountUser } from "@/entities/account/model/types";
import { getNewestCustomerOrder } from "@/entities/order/api/getNewestCustomerOrder";
import { linkOrdersByEmail } from "@/entities/order/api/linkOrdersByEmail";

/**
 * Once per account: pulls every KeyCRM order with its email (this also
 * restores a re-registered account's history), then seeds the saved
 * checkout details from the newest order. Runs where the confirmation link
 * lands and on every account page, so it still happens when the landing had
 * no session (a mail scanner opened the link first); after the first run
 * it costs one database update. A failed pull is logged and not repeated:
 * new orders still arrive through checkout and the KeyCRM webhook. Never
 * fails the page.
 */
export const setUpVerifiedAccount = async (user: AccountUser) => {
  try {
    const alreadySynced = await markOrdersSynced(user.id);
    if (alreadySynced) return;
  } catch (error) {
    console.error(`Marking orders synced for ${user.id} failed:`, error);
    return;
  }

  try {
    await linkOrdersByEmail(user.email);
  } catch (error) {
    console.error(`Order history pull for ${user.id} failed:`, error);
  }

  try {
    await seedAccountProfile(user.id, await getNewestCustomerOrder(user));
  } catch (error) {
    console.error(`Profile seed for ${user.id} failed:`, error);
  }
};
