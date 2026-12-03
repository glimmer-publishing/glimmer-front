import "server-only";
import { setOrdersSyncedAt } from "./db/setOrdersSyncedAt";

/**
 * Marks the account's order history as pulled from KeyCRM. Returns true when
 * it was already marked: the history was pulled before, so pull nothing now.
 * Only one call per account ever gets false, concurrent ones included.
 */
export const markOrdersSynced = (userId: string) => setOrdersSyncedAt(userId);
