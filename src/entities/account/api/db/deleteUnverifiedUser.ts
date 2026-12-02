import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { user } from "@/shared/api/db/schema";
import { normalizeEmail } from "@/shared/lib/text/normalizeEmail";

/* Deletes the unconfirmed account with this email, if there is one. */
export const deleteUnverifiedUser = async (email: string) => {
  await db
    .delete(user)
    .where(
      and(eq(user.email, normalizeEmail(email)), eq(user.emailVerified, false))
    );
};
