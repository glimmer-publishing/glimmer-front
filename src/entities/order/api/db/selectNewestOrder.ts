import "server-only";
import { desc, eq } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerOrder, customerOrderLine } from "@/shared/api/db/schema";
import type { OrderOwner, StoredOrder } from "../../model/types";
import { ownedBy } from "./ownedBy";
import { toStoredOrder } from "./toStoredOrder";

/* The owner's newest order with its lines, or null. */
export const selectNewestOrder = async (
  owner: OrderOwner
): Promise<StoredOrder | null> => {
  const [order] = await db
    .select()
    .from(customerOrder)
    .where(ownedBy(owner))
    .orderBy(desc(customerOrder.orderedAt))
    .limit(1);
  if (!order) return null;

  const lines = await db
    .select()
    .from(customerOrderLine)
    .where(eq(customerOrderLine.orderId, order.id));
  return toStoredOrder(order, lines);
};
