import "server-only";
import type { customerOrder, customerOrderLine } from "@/shared/api/db/schema";
import {
  toDeliveryServiceKey,
  toDeliveryTypeKey,
} from "@/shared/config/enumKeys";
import type { MirroredOrder } from "../../model/types";

/* An order row as inserted, without the id the caller assigns. */
type OrderRow = Omit<typeof customerOrder.$inferInsert, "id">;
/* A line row as inserted, without the order it belongs to. */
type LineRow = Omit<typeof customerOrderLine.$inferInsert, "orderId">;

/**
 * A mirrored order as database rows: delivery stored as stable keys, lines
 * numbered in order. Shared by the insert repositories in this folder only.
 */
export const toOrderRows = (
  order: MirroredOrder
): { order: OrderRow; lines: LineRow[] } => {
  const { delivery, lines, ...fields } = order;
  return {
    order: {
      ...fields,
      deliveryService: toDeliveryServiceKey(delivery.service),
      deliveryType: toDeliveryTypeKey(delivery.type),
      city: delivery.city,
      cityRef: delivery.cityRef,
      branchNumber: delivery.branchNumber,
      address: delivery.address,
    },
    lines: lines.map((line, position) => ({ ...line, position })),
  };
};
