import "server-only";
import { keyCrmOrderToMirrored } from "../lib/keycrmOrder";
import type { KeyCrmFullOrder } from "../model/keycrm";
import { insertNewOrder } from "./db/insertNewOrder";
import { selectOrderExists } from "./db/selectOrderExists";

/**
 * Inserts a KeyCRM order, read at `readAt`, that the mirror does not have
 * yet. One it already has is left alone: checkout wrote it, or it was
 * inserted earlier, and the status webhook keeps it current.
 */
export const mirrorKeyCrmOrder = async (
  order: KeyCrmFullOrder,
  readAt: Date
) => {
  if (await selectOrderExists(order.id)) return;
  await insertNewOrder(keyCrmOrderToMirrored(order, readAt));
};
