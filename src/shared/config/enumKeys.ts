import { DeliveryService, DeliveryType, PaymentOption } from "./enums";

/**
 * Stable keys for the delivery and payment enums, for storage. The enums'
 * values are their Ukrainian labels (and KeyCRM's values), so storing those
 * would tie saved data to today's wording. The order mirror and the saved
 * checkout details store these keys and turn them back into labels on read.
 */

/* A delivery service as stored; "" when unknown. */
export type DeliveryServiceKey = "nova_poshta" | "ukrposhta" | "";
/* A delivery type as stored; "" when unknown. */
export type DeliveryTypeKey = "branch" | "courier" | "parcel_locker" | "";
/**
 * A payment as stored. "online" is a MonoPay payment KeyCRM cannot tell
 * apart (card or ЄКнига); "" when unknown.
 */
export type PaymentKey =
  "card" | "national_cashback" | "cash_on_delivery" | "online" | "";

/* Every stored value, for typing the database columns. */
export const DELIVERY_SERVICE_KEYS = ["nova_poshta", "ukrposhta", ""] as const;
export const DELIVERY_TYPE_KEYS = [
  "branch",
  "courier",
  "parcel_locker",
  "",
] as const;
export const PAYMENT_KEYS = [
  "card",
  "national_cashback",
  "cash_on_delivery",
  "online",
  "",
] as const;

const SERVICE_KEY: Record<DeliveryService, DeliveryServiceKey> = {
  [DeliveryService.NOVA_POSHTA]: "nova_poshta",
  [DeliveryService.UKRPOSHTA]: "ukrposhta",
};

const TYPE_KEY: Record<DeliveryType, DeliveryTypeKey> = {
  [DeliveryType.BRANCH]: "branch",
  [DeliveryType.COURIER]: "courier",
  [DeliveryType.PARCEL_LOCKER]: "parcel_locker",
};

const PAYMENT_KEY: Record<PaymentOption, PaymentKey> = {
  [PaymentOption.CARD]: "card",
  [PaymentOption.NATIONAL_CASHBACK]: "national_cashback",
  [PaymentOption.CASH_ON_DELIVERY]: "cash_on_delivery",
};

/* The label of an online payment KeyCRM cannot tell card from ЄКнига for. */
export const ONLINE_PAYMENT_LABEL = "Онлайн-оплата";

/* The key a value is reversed from, or undefined. */
const reverse = <V extends string, K extends string>(
  map: Record<V, K>,
  key: string
) =>
  (Object.entries(map) as [V, K][]).find(([, stored]) => stored === key)?.[0];

/* A delivery service (or "") as stored. */
export const toDeliveryServiceKey = (
  service: DeliveryService | "" | undefined
): DeliveryServiceKey => (service ? SERVICE_KEY[service] : "");

/* A stored delivery service as the enum, or "". */
export const fromDeliveryServiceKey = (key: string): DeliveryService | "" =>
  reverse(SERVICE_KEY, key) ?? "";

/* A delivery type (or "") as stored. */
export const toDeliveryTypeKey = (
  type: DeliveryType | "" | undefined
): DeliveryTypeKey => (type ? TYPE_KEY[type] : "");

/* A stored delivery type as the enum, or "". */
export const fromDeliveryTypeKey = (key: string): DeliveryType | "" =>
  reverse(TYPE_KEY, key) ?? "";

/* A checkout payment option as stored. */
export const toPaymentKey = (payment: PaymentOption): PaymentKey =>
  PAYMENT_KEY[payment];

/* A stored payment as the customer reads it, or "" when unknown. */
export const paymentLabel = (key: string): string => {
  if (key === "online") return ONLINE_PAYMENT_LABEL;
  return reverse(PAYMENT_KEY, key) ?? "";
};
