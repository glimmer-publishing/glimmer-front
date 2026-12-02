import "server-only";
import { seedAccountProfile } from "@/entities/account/api/seedAccountProfile";
import type { AccountUser } from "@/entities/account/model/types";
import { getNewestCustomerOrder } from "@/entities/order/api/getNewestCustomerOrder";
import { linkOrdersByEmail } from "@/entities/order/api/linkOrdersByEmail";

/**
 * What follows a confirmed email: the account now sees every order with
 * that email, so pull them from KeyCRM (this restores a re-registered
 * account's history and heals missed webhooks), then seed the saved checkout
 * details from the newest order. Neither may fail the confirmation, and
 * both are safe to repeat (a second visit changes nothing).
 */
export const completeEmailVerification = async (user: AccountUser) => {
  try {
    await linkOrdersByEmail(user.email);
  } catch (error) {
    console.error(`Order sync for ${user.id} failed:`, error);
  }

  try {
    await seedAccountProfile(user.id, await getNewestCustomerOrder(user));
  } catch (error) {
    console.error(`Profile seed for ${user.id} failed:`, error);
  }
};
