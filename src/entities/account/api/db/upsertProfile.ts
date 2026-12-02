import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerProfile, user } from "@/shared/api/db/schema";
import {
  toDeliveryServiceKey,
  toDeliveryTypeKey,
} from "@/shared/config/enumKeys";
import type { ProfileDetails } from "../../model/types";

/**
 * Writes the account's saved details, replacing what was there, and the
 * first name as the account's name, in one batch.
 */
export const upsertProfile = async (
  userId: string,
  details: ProfileDetails
) => {
  const values = {
    ...details,
    deliveryService: toDeliveryServiceKey(details.deliveryService),
    deliveryType: toDeliveryTypeKey(details.deliveryType),
    updatedAt: new Date(),
  };
  await db.batch([
    db
      .insert(customerProfile)
      .values({ userId, ...values })
      .onConflictDoUpdate({ target: customerProfile.userId, set: values }),
    db
      .update(user)
      .set({ name: details.name, updatedAt: new Date() })
      .where(eq(user.id, userId)),
  ]);
};
