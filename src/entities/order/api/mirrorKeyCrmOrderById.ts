import "server-only";
import { fetchKeyCrmOrder } from "./keycrm/fetchKeyCrmOrder";
import { mirrorKeyCrmOrder } from "./mirrorKeyCrmOrder";

/**
 * Reads one order from KeyCRM and brings it into the mirror: one KeyCRM
 * call. Throws when KeyCRM refuses (the error carries its status).
 */
export const mirrorKeyCrmOrderById = async (id: number) => {
  const readAt = new Date();
  await mirrorKeyCrmOrder(await fetchKeyCrmOrder(id), readAt);
};
