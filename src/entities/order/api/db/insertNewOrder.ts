import "server-only";
import { db } from "@/shared/api/db/client";
import { customerOrder, customerOrderLine } from "@/shared/api/db/schema";
import type { MirroredOrder } from "../../model/types";
import { toOrderRows } from "./toOrderRows";

/**
 * Inserts the order under a new row id, with its lines, in one batch.
 * Throws when a row with its KeyCRM id already exists.
 */
export const insertNewOrder = async (order: MirroredOrder) => {
  const id = crypto.randomUUID();
  const rows = toOrderRows(order);
  const insert = db.insert(customerOrder).values({ ...rows.order, id });
  const lines = rows.lines.map((line) => ({ ...line, orderId: id }));

  await (lines.length
    ? db.batch([insert, db.insert(customerOrderLine).values(lines)])
    : insert);
};
