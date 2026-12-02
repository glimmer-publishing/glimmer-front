import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerOrder, customerOrderLine } from "@/shared/api/db/schema";
import type { KeyCrmOwnedFields, MirroredOrder } from "../../model/types";
import { toOrderRows } from "./toOrderRows";

/**
 * Writes an order built from KeyCRM. An order checkout wrote keeps its own
 * lines and prices and gets only `owned`. One the mirror has from KeyCRM
 * alone is replaced whole, lines included. A new one is inserted. Safe to
 * repeat; a concurrent insert of the same order falls back to the update.
 */
export const upsertOrderFromKeyCrm = async (
  order: MirroredOrder,
  owned: KeyCrmOwnedFields
): Promise<"inserted" | "updated"> => {
  const [existing] = await db
    .select({ id: customerOrder.id, source: customerOrder.source })
    .from(customerOrder)
    .where(eq(customerOrder.keycrmId, order.keycrmId))
    .limit(1);

  if (existing?.source === "site") {
    await db
      .update(customerOrder)
      .set({ ...owned, updatedAt: new Date() })
      .where(eq(customerOrder.id, existing.id));
    return "updated";
  }

  const rows = toOrderRows(order);

  if (existing) {
    const lines = rows.lines.map((line) => ({ ...line, orderId: existing.id }));
    const update = db
      .update(customerOrder)
      .set({ ...rows.order, updatedAt: new Date() })
      .where(eq(customerOrder.id, existing.id));
    const dropLines = db
      .delete(customerOrderLine)
      .where(eq(customerOrderLine.orderId, existing.id));
    await (lines.length
      ? db.batch([
          update,
          dropLines,
          db.insert(customerOrderLine).values(lines),
        ])
      : db.batch([update, dropLines]));
    return "updated";
  }

  const id = crypto.randomUUID();
  const insert = db.insert(customerOrder).values({ ...rows.order, id });
  try {
    await (rows.lines.length
      ? db.batch([
          insert,
          db
            .insert(customerOrderLine)
            .values(rows.lines.map((line) => ({ ...line, orderId: id }))),
        ])
      : insert);
    return "inserted";
  } catch (error) {
    const [raced] = await db
      .select({ id: customerOrder.id })
      .from(customerOrder)
      .where(eq(customerOrder.keycrmId, order.keycrmId))
      .limit(1);
    if (!raced) throw error;
    return upsertOrderFromKeyCrm(order, owned);
  }
};
