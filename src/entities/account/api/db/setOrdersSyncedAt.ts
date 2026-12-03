import "server-only";
import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { user } from "@/shared/api/db/schema";

/**
 * Sets `orders_synced_at` to now unless it is already set. Returns true when
 * it was already set, i.e. this call changed nothing.
 */
export const setOrdersSyncedAt = async (userId: string) => {
  const updated = await db
    .update(user)
    .set({ ordersSyncedAt: new Date() })
    .where(and(eq(user.id, userId), isNull(user.ordersSyncedAt)))
    .returning({ id: user.id });
  return updated.length === 0;
};
