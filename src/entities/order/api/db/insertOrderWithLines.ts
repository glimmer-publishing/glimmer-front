import "server-only";
import { inArray, sql } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerOrder, customerOrderLine } from "@/shared/api/db/schema";
import type { MirroredOrder } from "../../model/types";
import { toOrderRows } from "./toOrderRows";

/**
 * Writes an order checkout placed, as row `id`, with its lines, in one batch (Neon runs
 * it atomically). If the KeyCRM webhook mirrored the same order a moment
 * earlier, this replaces it, lines included, but keeps the status, ТТН and
 * date KeyCRM reported.
 */
export const insertOrderWithLines = async (
  id: string,
  order: MirroredOrder
) => {
  const rows = toOrderRows(order);
  /* Everything but what KeyCRM owns (status, ТТН, date). */
  const siteFields = {
    userId: rows.order.userId,
    email: rows.order.email,
    phone: rows.order.phone,
    buyerName: rows.order.buyerName,
    recipientName: rows.order.recipientName,
    recipientPhone: rows.order.recipientPhone,
    orderedAt: rows.order.orderedAt,
    deliveryService: rows.order.deliveryService,
    deliveryType: rows.order.deliveryType,
    city: rows.order.city,
    cityRef: rows.order.cityRef,
    branchNumber: rows.order.branchNumber,
    address: rows.order.address,
    payment: rows.order.payment,
    promocode: rows.order.promocode,
    goodsTotal: rows.order.goodsTotal,
    total: rows.order.total,
    source: rows.order.source,
  };
  const orderId = sql`(select ${customerOrder.id} from ${customerOrder} where ${customerOrder.keycrmId} = ${order.keycrmId})`;

  const upsertOrder = db
    .insert(customerOrder)
    .values({ ...rows.order, id })
    .onConflictDoUpdate({
      target: customerOrder.keycrmId,
      set: { ...siteFields, updatedAt: new Date() },
    });
  const dropLines = db
    .delete(customerOrderLine)
    .where(inArray(customerOrderLine.orderId, orderId));

  await (rows.lines.length
    ? db.batch([
        upsertOrder,
        dropLines,
        db
          .insert(customerOrderLine)
          .values(rows.lines.map((line) => ({ ...line, orderId }))),
      ])
    : db.batch([upsertOrder, dropLines]));
};
