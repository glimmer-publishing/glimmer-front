import "server-only";
import { desc, inArray } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerOrder, customerOrderLine } from "@/shared/api/db/schema";
import type { OrderOwner, StoredOrder } from "../../model/types";
import { ownedBy } from "./ownedBy";
import { toStoredOrder } from "./toStoredOrder";

/* The owner's orders with their lines, newest first, at most `limit`. */
export const selectOrdersByOwner = async (
  owner: OrderOwner,
  limit: number
): Promise<StoredOrder[]> => {
  const orders = await db
    .select()
    .from(customerOrder)
    .where(ownedBy(owner))
    .orderBy(desc(customerOrder.orderedAt))
    .limit(limit);
  if (!orders.length) return [];

  const lines = await db
    .select()
    .from(customerOrderLine)
    .where(
      inArray(
        customerOrderLine.orderId,
        orders.map((order) => order.id)
      )
    );

  return orders.map((order) => toStoredOrder(order, lines));
};
