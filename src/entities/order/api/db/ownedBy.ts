import "server-only";
import { eq, or } from "drizzle-orm";
import { customerOrder } from "@/shared/api/db/schema";
import { normalizeEmail } from "@/shared/lib/text/normalizeEmail";
import type { OrderOwner } from "../../model/types";

/**
 * The orders an account sees: placed by it while signed in, or carrying its
 * verified email. Shared by the repositories in this folder only.
 */
export const ownedBy = (owner: OrderOwner) =>
  or(
    eq(customerOrder.userId, owner.id),
    eq(customerOrder.email, normalizeEmail(owner.email))
  );
