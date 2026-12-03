import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerOrder } from "@/shared/api/db/schema";

/* Whether a row has this KeyCRM id. */
export const selectOrderExists = async (keycrmId: number) => {
  const [row] = await db
    .select({ id: customerOrder.id })
    .from(customerOrder)
    .where(eq(customerOrder.keycrmId, keycrmId))
    .limit(1);
  return !!row;
};
