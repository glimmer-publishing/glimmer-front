import "server-only";
import { inArray, sql } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerOrder, customerOrderLine } from "@/shared/api/db/schema";
import type { MirroredOrder } from "../../model/types";
import { toOrderRows } from "./toOrderRows";

/**
 * Writes an order as row `id`, with its lines, in one batch (Neon runs it
 * atomically). If a row with its KeyCRM id exists, it is replaced, lines
 * included, except for the `keepOnConflict` fields, which keep their stored
 * values.
 */
export const insertOrderWithLines = async (
  id: string,
  order: MirroredOrder,
  keepOnConflict: readonly string[]
) => {
  const rows = toOrderRows(order);
  const replaced = Object.fromEntries(
    Object.entries(rows.order).filter(([key]) => !keepOnConflict.includes(key))
  );
  const orderId = sql`(select ${customerOrder.id} from ${customerOrder} where ${customerOrder.keycrmId} = ${order.keycrmId})`;

  const upsertOrder = db
    .insert(customerOrder)
    .values({ ...rows.order, id })
    .onConflictDoUpdate({
      target: customerOrder.keycrmId,
      set: { ...replaced, updatedAt: new Date() },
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
