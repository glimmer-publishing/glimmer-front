import "server-only";
import { isProduction } from "@/shared/config/env";
import { keyCrmWebhookToStatusFields } from "../lib/keycrmOrder";
import type { KeyCrmStatusWebhook } from "../model/keycrm";
import { updateOrderStatus } from "./db/updateOrderStatus";
import { fetchKeyCrmOrder } from "./keycrm/fetchKeyCrmOrder";
import { mirrorKeyCrmOrder } from "./mirrorKeyCrmOrder";

/**
 * Applies KeyCRM's status webhook: the status, ТТН and shipping date go
 * straight onto our row, with no call to KeyCRM. A retry older than the
 * row is ignored. Only an order we have no row for (entered in KeyCRM, or
 * one checkout failed to save) is read from KeyCRM once and inserted.
 * Does nothing outside production. Throws when KeyCRM or the database
 * fails, so the webhook answers 5xx and KeyCRM retries.
 */
export const applyKeyCrmStatusChange = async (body: KeyCrmStatusWebhook) => {
  if (!isProduction) return;

  const outcome = await updateOrderStatus(
    body.id,
    keyCrmWebhookToStatusFields(body)
  );
  if (outcome !== "missing") return;

  const readAt = new Date();
  await mirrorKeyCrmOrder(await fetchKeyCrmOrder(body.id), readAt);
};
