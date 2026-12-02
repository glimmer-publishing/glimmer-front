import "server-only";
import type { customerOrder, customerOrderLine } from "@/shared/api/db/schema";
import {
  fromDeliveryServiceKey,
  fromDeliveryTypeKey,
} from "@/shared/config/enumKeys";
import type { StoredOrder } from "../../model/types";

/**
 * An order row and its line rows as a stored order: stable keys back to the
 * delivery enums, lines in their position order. Shared by the select
 * repositories in this folder only.
 */
export const toStoredOrder = (
  row: typeof customerOrder.$inferSelect,
  lineRows: (typeof customerOrderLine.$inferSelect)[]
): StoredOrder => ({
  keycrmId: row.keycrmId,
  userId: row.userId,
  email: row.email,
  phone: row.phone,
  buyerName: row.buyerName,
  recipientName: row.recipientName,
  recipientPhone: row.recipientPhone,
  orderedAt: row.orderedAt,
  status: row.status,
  keycrmStatusId: row.keycrmStatusId,
  keycrmAsOf: row.keycrmAsOf,
  trackingCode: row.trackingCode,
  shippingDate: row.shippingDate,
  delivery: {
    service: fromDeliveryServiceKey(row.deliveryService),
    type: fromDeliveryTypeKey(row.deliveryType),
    city: row.city,
    cityRef: row.cityRef,
    branchNumber: row.branchNumber,
    address: row.address,
  },
  payment: row.payment,
  promocode: row.promocode,
  goodsTotal: row.goodsTotal,
  total: row.total,
  source: row.source,
  lines: lineRows
    .filter((line) => line.orderId === row.id)
    .sort((a, b) => a.position - b.position)
    .map((line) => ({
      key: String(line.id),
      productId: line.productId,
      sku: line.sku,
      title: line.title,
      author: line.author,
      quantity: line.quantity,
      basePrice: line.basePrice,
      unitPrice: line.unitPrice,
      preOrderShippingDate: line.preOrderShippingDate,
    })),
});
