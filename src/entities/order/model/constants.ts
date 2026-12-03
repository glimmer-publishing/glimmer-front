import { DeliveryService } from "@/shared/config/enums";

/**
 * How the storefront writes orders into KeyCRM, and therefore how the order
 * mirror reads them back. Both sides import these, so a change here changes
 * both: createOrder and the MonoPay callback (features/checkout) write with
 * them, lib/keycrmOrder.ts reads with them. The product name format is in
 * lib/keycrmProductName.ts.
 */

/* KeyCRM's id of the storefront as an order source. */
export const KEYCRM_SITE_SOURCE_ID = 1;

/* KeyCRM's delivery service ids. */
export const KEYCRM_DELIVERY_SERVICE_IDS: Record<DeliveryService, number> = {
  [DeliveryService.NOVA_POSHTA]: 9,
  [DeliveryService.UKRPOSHTA]: 5,
};

/* KeyCRM's id of the MonoPay payment method. */
export const KEYCRM_MONOPAY_METHOD_ID = 6;

/**
 * The order fields only KeyCRM changes once an order exists: its status,
 * ТТН and shipping date, with how current they are. Checkout's own write
 * never overwrites them; the status webhook writes them (plus the email).
 */
export const KEYCRM_STATUS_KEYS = [
  "status",
  "keycrmStatusId",
  "keycrmAsOf",
  "trackingCode",
  "shippingDate",
] as const;
