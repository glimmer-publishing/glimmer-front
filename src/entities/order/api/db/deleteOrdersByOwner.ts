import "server-only";
import { and, eq, isNull, or } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerOrder } from "@/shared/api/db/schema";
import { normalizeEmail } from "@/shared/lib/text/normalizeEmail";
import type { OrderOwner } from "../../model/types";

/**
 * Deletes the owner's orders, lines included: those it placed, and those
 * with its email that no other account placed while signed in.
 */
export const deleteOrdersByOwner = async (owner: OrderOwner) => {
  await db
    .delete(customerOrder)
    .where(
      or(
        eq(customerOrder.userId, owner.id),
        and(
          eq(customerOrder.email, normalizeEmail(owner.email)),
          isNull(customerOrder.userId)
        )
      )
    );
};
