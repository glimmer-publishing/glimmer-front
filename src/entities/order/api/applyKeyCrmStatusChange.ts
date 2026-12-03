import "server-only";
import { keyCrmWebhookToStatusFields } from "../lib/keycrmOrder";
import type { KeyCrmStatusWebhook } from "../model/keycrm";
import { updateOrderStatus } from "./db/updateOrderStatus";

/**
 * Applies KeyCRM's status webhook: the status, ТТН and shipping date go
 * straight onto our row, with no call to KeyCRM. A retry older than the
 * row is ignored ("stale"). "missing" means we have no row for the order;
 * the caller decides whether to read it in (mirrorKeyCrmOrderById).
 */
export const applyKeyCrmStatusChange = (body: KeyCrmStatusWebhook) =>
  updateOrderStatus(body.id, keyCrmWebhookToStatusFields(body));
