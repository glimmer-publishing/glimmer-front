import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { account } from "@/shared/api/db/schema";

/**
 * Whether the account has a password: Better Auth keeps it on a
 * "credential" account row, which a Google or Facebook sign-up never gets.
 */
export const selectHasPassword = async (userId: string) => {
  const [row] = await db
    .select({ id: account.id })
    .from(account)
    .where(
      and(eq(account.userId, userId), eq(account.providerId, "credential"))
    )
    .limit(1);
  return !!row;
};
