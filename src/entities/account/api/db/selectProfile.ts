import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/shared/api/db/client";
import { customerProfile } from "@/shared/api/db/schema";
import {
  fromDeliveryServiceKey,
  fromDeliveryTypeKey,
} from "@/shared/config/enumKeys";
import type { ProfileDetails } from "../../model/types";

/* A profile row as the account's saved details. */
const toProfileDetails = (
  row: typeof customerProfile.$inferSelect
): ProfileDetails => ({
  name: row.name,
  surname: row.surname,
  phone: row.phone,
  deliveryService: fromDeliveryServiceKey(row.deliveryService),
  deliveryType: fromDeliveryTypeKey(row.deliveryType),
  city: row.city,
  cityRef: row.cityRef,
  branchNumber: row.branchNumber,
  address: row.address,
});

/* The account's saved checkout details, or null when it has none. */
export const selectProfile = async (
  userId: string
): Promise<ProfileDetails | null> => {
  const [row] = await db
    .select()
    .from(customerProfile)
    .where(eq(customerProfile.userId, userId))
    .limit(1);
  return row ? toProfileDetails(row) : null;
};
