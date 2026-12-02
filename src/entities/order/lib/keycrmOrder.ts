import type { PaymentKey } from "@/shared/config/enumKeys";
import { DeliveryService, DeliveryType } from "@/shared/config/enums";
import { normalizeEmail } from "@/shared/lib/text/normalizeEmail";
import {
  KEYCRM_DELIVERY_SERVICE_IDS,
  KEYCRM_MONOPAY_METHOD_ID,
} from "../model/constants";
import type {
  KeyCrmFullOrder,
  KeyCrmShipping,
  KeyCrmStatusWebhook,
} from "../model/keycrm";
import type {
  CustomerOrderStatus,
  KeyCrmOwnedFields,
  KeyCrmStatusFields,
  MirroredOrder,
} from "../model/types";
import { parseKeyCrmProductName } from "./keycrmProductName";

/**
 * Pure mapping from KeyCRM's order and status webhook to the mirror's domain
 * shape. Shared by the webhook and the sync at email verification, so both
 * agree on statuses, dates and delivery.
 */

/**
 * KeyCRM status ids, per the agreed table. TODO(017): fill in the ids from
 * KeyCRM (Налаштування → Статуси, or GET /order/status) before release:
 * - Прийнято (new), Очікує передоплату → "accepted"
 * - Створена накладна → "packing"
 * - У дорозі, У відділенні → "shipped"
 * - Повертається → "returning"
 * - Виконано (completed) → "received"
 * - Скасовано (canceled), Повернення прийнято → "canceled"
 * Until then every status falls back to its group (and is logged).
 */
const STATUS_BY_ID: Record<number, CustomerOrderStatus> = {};

/**
 * The fallback by KeyCRM's status group, for a status the table does not
 * name. KeyCRM's groups are, in order: new, approval, production, delivery,
 * completed, canceled.
 */
const STATUS_BY_GROUP: Record<number, CustomerOrderStatus> = {
  1: "accepted",
  2: "accepted",
  3: "packing",
  4: "shipped",
  5: "received",
  6: "canceled",
};

/* A KeyCRM delivery service id as the service, or undefined. */
const serviceById = (id: number | null | undefined) =>
  (
    Object.entries(KEYCRM_DELIVERY_SERVICE_IDS) as [DeliveryService, number][]
  ).find(([, serviceId]) => serviceId === id)?.[0];

/**
 * The customer-facing status of a KeyCRM status id. One the table does not
 * name is guessed from its group and logged, so the table can be extended.
 */
const mapKeyCrmStatus = (
  orderId: number,
  statusId: number | null | undefined,
  groupId: number | null | undefined
): CustomerOrderStatus => {
  const mapped = statusId && STATUS_BY_ID[statusId];
  if (mapped) return mapped;
  console.warn(
    `KeyCRM order ${orderId}: status ${statusId} not in the mapping; guessed from group ${groupId}.`
  );
  return (groupId && STATUS_BY_GROUP[groupId]) || "accepted";
};

/* Hryvnias as integer kopecks. */
const toKopecks = (hryvnias: number | null | undefined) =>
  Math.round((hryvnias ?? 0) * 100);

/**
 * A KeyCRM UTC time ("YYYY-MM-DD HH:MM:SS" or ISO) as a Date, or null.
 */
const parseKeyCrmTime = (value: string | null | undefined) => {
  if (!value) return null;
  const iso = value.includes("T") ? value : `${value.replace(" ", "T")}Z`;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
};

/**
 * KeyCRM's "Дата доставки / відправки" as YYYY-MM-DD. It is a date entered
 * by hand and sent as midnight UTC, so its date part is the day meant.
 */
const parseShippingDate = (value: string | null | undefined) => {
  const match = value?.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : null;
};

/**
 * The delivery type of an order KeyCRM holds only as text: a street address
 * means courier, a pickup point named as a locker means parcel locker, any
 * other pickup point or postcode means branch.
 */
const inferDeliveryType = (shipping: KeyCrmShipping): DeliveryType | "" => {
  const point = shipping.shipping_receive_point?.trim() ?? "";
  if (/поштомат/i.test(point)) return DeliveryType.PARCEL_LOCKER;
  if (point || shipping.shipping_address_zip?.trim()) {
    return DeliveryType.BRANCH;
  }
  if (shipping.shipping_secondary_line?.trim()) return DeliveryType.COURIER;
  return "";
};

/**
 * The payment as a stored key: "online" when the order has a MonoPay
 * payment (KeyCRM cannot tell card from ЄКнига), otherwise "" (unknown;
 * the cabinet then shows no payment). Orders checkout wrote keep their own.
 */
const paymentKey = (order: KeyCrmFullOrder): PaymentKey =>
  order.payments?.some(
    (payment) => payment.payment_method_id === KEYCRM_MONOPAY_METHOD_ID
  )
    ? "online"
    : "";

/**
 * What the status webhook updates on an order the mirror already has: the
 * status, ТТН and shipping date, as of the status change.
 */
export const keyCrmWebhookToStatusFields = (
  body: KeyCrmStatusWebhook
): KeyCrmStatusFields => ({
  status: mapKeyCrmStatus(body.id, body.status_id, body.status_group_id),
  keycrmStatusId: body.status_id,
  keycrmAsOf: new Date(body.status_changed_at),
  trackingCode: body.tracking_code.trim() || null,
  shippingDate: parseShippingDate(body.shipping_date_actual),
});

/**
 * The fields KeyCRM owns, from an order read at `readAt`: what a manager
 * changes after the order is placed. An order checkout wrote gets only
 * these from KeyCRM.
 */
export const keyCrmOwnedFields = (
  order: KeyCrmFullOrder,
  readAt: Date
): KeyCrmOwnedFields => {
  const email = normalizeEmail(order.buyer?.email);
  const phone = order.buyer?.phone?.trim() ?? "";
  return {
    status: mapKeyCrmStatus(order.id, order.status_id, order.status_group_id),
    keycrmStatusId: order.status_id ?? null,
    keycrmAsOf: readAt,
    trackingCode: order.shipping?.tracking_code?.trim() || null,
    shippingDate: parseShippingDate(order.shipping?.shipping_date_actual),
    /* A contact KeyCRM left empty never blanks the one we have. */
    ...(email && { email }),
    ...(phone && { phone }),
  };
};

/**
 * A KeyCRM order as a whole mirrored order, for one checkout never wrote
 * (entered in KeyCRM, or one checkout failed to save), with its
 * keyCrmOwnedFields. Base prices are unknown.
 */
export const keyCrmOrderToMirrored = (
  order: KeyCrmFullOrder,
  owned: KeyCrmOwnedFields
): MirroredOrder => {
  const shipping = order.shipping ?? {};
  const service = serviceById(shipping.delivery_service_id) ?? "";
  const type = inferDeliveryType(shipping);
  const isUkrposhtaPickup =
    service === DeliveryService.UKRPOSHTA && type !== DeliveryType.COURIER;
  const orderedAt =
    parseKeyCrmTime(order.ordered_at) ??
    parseKeyCrmTime(order.created_at) ??
    new Date();
  const buyerName = order.buyer?.full_name?.trim() ?? "";

  return {
    keycrmId: order.id,
    userId: null,
    ...owned,
    email: owned.email ?? "",
    phone: owned.phone ?? "",
    buyerName,
    recipientName: shipping.recipient_full_name?.trim() || buyerName,
    recipientPhone:
      shipping.recipient_phone?.trim() || order.buyer?.phone?.trim() || "",
    orderedAt,
    delivery: {
      service,
      type,
      city: shipping.shipping_address_city?.trim() ?? "",
      cityRef: "",
      branchNumber:
        (isUkrposhtaPickup
          ? shipping.shipping_address_zip
          : shipping.shipping_receive_point
        )?.trim() ?? "",
      address:
        type === DeliveryType.COURIER
          ? (shipping.shipping_secondary_line?.trim() ?? "")
          : "",
    },
    payment: paymentKey(order),
    promocode: order.promocode?.trim() || null,
    goodsTotal: null,
    total: toKopecks(order.grand_total),
    source: "keycrm",
    lines: (order.products ?? []).map((product) => ({
      productId: null,
      sku: product.sku?.trim() ?? "",
      ...parseKeyCrmProductName(product.name),
      quantity: Math.max(1, Math.round(product.quantity ?? 1)),
      basePrice: null,
      unitPrice: toKopecks(product.price_sold ?? product.price),
      preOrderShippingDate: null,
    })),
  };
};
