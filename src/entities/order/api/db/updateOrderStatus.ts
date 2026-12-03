import "server-only";
import { and, eq, isNull, lte, or } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerOrder } from "@/shared/api/db/schema";
import type { KeyCrmStatusFields } from "../../model/types";

/**
 * Sets the status, ТТН, shipping date and email of the order with this
 * KeyCRM id, unless the row is already as of a later change. "stale" means
 * the row is newer (a retry of an earlier change); "missing" means there is
 * no row.
 */
export const updateOrderStatus = async (
  keycrmId: number,
  fields: KeyCrmStatusFields
): Promise<"updated" | "stale" | "missing"> => {
  const updated = await db
    .update(customerOrder)
    .set({ ...fields, updatedAt: new Date() })
    .where(
      and(
        eq(customerOrder.keycrmId, keycrmId),
        or(
          isNull(customerOrder.keycrmAsOf),
          lte(customerOrder.keycrmAsOf, fields.keycrmAsOf)
        )
      )
    )
    .returning({ id: customerOrder.id });
  if (updated.length) return "updated";

  const [existing] = await db
    .select({ id: customerOrder.id })
    .from(customerOrder)
    .where(eq(customerOrder.keycrmId, keycrmId))
    .limit(1);
  return existing ? "stale" : "missing";
};
