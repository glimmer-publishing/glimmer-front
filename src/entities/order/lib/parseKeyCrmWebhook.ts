import type { KeyCrmStatusWebhook } from "../model/keycrm";

/* Whether a value is a positive whole number. */
const isId = (value: unknown): value is number =>
  Number.isSafeInteger(value) && (value as number) > 0;

/**
 * KeyCRM's status webhook body, or null when the body is anything else
 * (the automation's template must match KeyCrmStatusWebhook).
 */
export const parseKeyCrmWebhook = (
  rawBody: string
): KeyCrmStatusWebhook | null => {
  let body: Partial<Record<keyof KeyCrmStatusWebhook, unknown>>;
  try {
    body = JSON.parse(rawBody) ?? {};
  } catch {
    return null;
  }

  const isValid =
    isId(body.id) &&
    isId(body.status_id) &&
    isId(body.status_group_id) &&
    typeof body.status_changed_at === "string" &&
    !Number.isNaN(Date.parse(body.status_changed_at)) &&
    typeof body.buyer_email === "string" &&
    typeof body.tracking_code === "string" &&
    typeof body.shipping_date_actual === "string";

  return isValid ? (body as KeyCrmStatusWebhook) : null;
};
