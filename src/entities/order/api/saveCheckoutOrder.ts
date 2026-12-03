import "server-only";
import { KEYCRM_STATUS_KEYS } from "../model/constants";
import type { MirroredOrder } from "../model/types";
import { insertOrderWithLines } from "./db/insertOrderWithLines";

/**
 * Keeps the order checkout just placed, with everything KeyCRM never
 * receives (product ids, base prices, the Nova Poshta Ref, the account).
 * `id` is the row's id, the same UUID checkout sent KeyCRM as source_uuid.
 * If the webhook got there first, checkout's data replaces its row, but the
 * status, ТТН and date KeyCRM reported stay.
 */
export const saveCheckoutOrder = (id: string, order: MirroredOrder) =>
  insertOrderWithLines(id, order, KEYCRM_STATUS_KEYS);
