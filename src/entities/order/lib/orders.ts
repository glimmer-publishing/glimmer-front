import type { CustomerOrder, CustomerOrderStatus } from "../model/types";

/* Statuses after which nothing more happens to the order. */
const FINAL_STATUSES: CustomerOrderStatus[] = ["received", "canceled"];

/* Working days, Monday to Friday, between an order and its default shipping date. */
const DEFAULT_SHIPPING_WORK_DAYS = 3;

/* Only books from a received order can be reviewed from the account. */
export const canReviewOrder = (order: CustomerOrder) =>
  order.status === "received";

/* Whether the order is still in progress: not received or canceled. */
const isOrderInProgress = (order: CustomerOrder) =>
  !FINAL_STATUSES.includes(order.status);

/**
 * The tracking number to show: from Створена накладна on, until the order
 * is received or canceled.
 */
export const visibleTrackingNumber = (order: CustomerOrder) =>
  order.status !== "accepted" && isOrderInProgress(order)
    ? order.trackingNumber || null
    : null;

/* A YYYY-MM-DD date moved forward by a number of working days, Monday to Friday. */
export const addWorkDays = (isoDate: string, days: number) => {
  const date = new Date(`${isoDate}T00:00:00Z`);
  let left = days;
  while (left > 0) {
    date.setUTCDate(date.getUTCDate() + 1);
    const weekday = date.getUTCDay();
    if (weekday !== 0 && weekday !== 6) left -= 1;
  }
  return date.toISOString().slice(0, 10);
};

/* Statuses before the parcel leaves, when a computed date is still useful. */
const NOT_SHIPPED: CustomerOrderStatus[] = ["accepted", "packing"];

/**
 * The shipping date the cabinet shows, as YYYY-MM-DD, or null for none:
 * 1. none at all once the order is received or canceled;
 * 2. with pre-order books, the latest of their pre-order shipping dates;
 * 3. otherwise KeyCRM's "Дата доставки / відправки";
 * 4. otherwise, only while it has not shipped, three working days after
 *    the order was placed. A shipped order without a real date shows none.
 */
export const orderShippingDate = (order: CustomerOrder) => {
  if (!isOrderInProgress(order)) return null;

  const preOrderDates = order.lines
    .map((line) => line.preOrderShippingDate)
    .filter((date): date is string => !!date)
    .sort();
  if (preOrderDates.length) return preOrderDates[preOrderDates.length - 1];
  if (order.shippingDate) return order.shippingDate;

  return NOT_SHIPPED.includes(order.status)
    ? addWorkDays(order.orderedAt, DEFAULT_SHIPPING_WORK_DAYS)
    : null;
};
