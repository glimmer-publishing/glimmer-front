import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { user } from "@/shared/api/db/schema";
import { normalizeEmail } from "@/shared/lib/text/normalizeEmail";

/* The id of the verified account with this email, or null. */
export const selectVerifiedUserByEmail = async (email: string) => {
  const [row] = await db
    .select({ id: user.id })
    .from(user)
    .where(
      and(eq(user.email, normalizeEmail(email)), eq(user.emailVerified, true))
    )
    .limit(1);
  return row?.id ?? null;
};
