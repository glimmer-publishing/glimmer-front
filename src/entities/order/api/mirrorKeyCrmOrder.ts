import "server-only";
import { keyCrmOrderToMirrored, keyCrmOwnedFields } from "../lib/keycrmOrder";
import type { KeyCrmFullOrder } from "../model/keycrm";
import { upsertOrderFromKeyCrm } from "./db/upsertOrderFromKeyCrm";

/**
 * Brings one KeyCRM order, read at `readAt`, into the mirror (inserted,
 * replaced, or only KeyCRM's fields updated on an order checkout wrote).
 */
export const mirrorKeyCrmOrder = (order: KeyCrmFullOrder, readAt: Date) => {
  const owned = keyCrmOwnedFields(order, readAt);
  return upsertOrderFromKeyCrm(keyCrmOrderToMirrored(order, owned), owned);
};
