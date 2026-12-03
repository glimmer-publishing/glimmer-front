import "server-only";
import { isProduction } from "@/shared/config/env";
import { normalizeEmail } from "@/shared/lib/text/normalizeEmail";
import type { KeyCrmFullOrder } from "../model/keycrm";
import { fetchKeyCrmOrdersPage } from "./keycrm/fetchKeyCrmOrdersPage";
import { mirrorKeyCrmOrder } from "./mirrorKeyCrmOrder";

/* At most this many pages (of 50) of one email's orders are pulled. */
const MAX_PAGES = 4;

/**
 * Pulls every KeyCRM order with this email that the mirror lacks, so the
 * account sees them (production only). Runs once per verified account
 * (setUpVerifiedAccount), which also restores a re-registered account's
 * history. One order failing to save is logged and skipped.
 */
export const linkOrdersByEmail = async (email: string) => {
  if (!isProduction) return;

  const wanted = normalizeEmail(email);
  const readAt = new Date();
  const orders: KeyCrmFullOrder[] = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const result = await fetchKeyCrmOrdersPage(page, { buyerEmail: wanted });
    orders.push(...result.data);
    if (!result.next_page_url) break;
  }
  if (!orders.length) return;

  for (const order of orders) {
    /* KeyCRM's filter may match loosely; keep exact matches only. */
    if (normalizeEmail(order.buyer?.email) !== wanted) continue;
    try {
      await mirrorKeyCrmOrder(order, readAt);
    } catch (error) {
      console.error(`Mirroring KeyCRM order ${order.id} failed:`, error);
    }
  }
};
