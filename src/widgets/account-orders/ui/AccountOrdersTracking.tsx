"use client";

import { visibleTrackingNumber } from "@/entities/order/lib/orders";
import type { CustomerOrder } from "@/entities/order/model/types";

type AccountOrdersTrackingProps = {
  /* The order. */
  order: CustomerOrder;
};

/**
 * The tracking number (ТТН) beside the order's status, from Готується до
 * відправки until the order is received or canceled. A click on the number
 * selects it for copying instead of toggling the card.
 */
export default function AccountOrdersTracking({
  order,
}: AccountOrdersTrackingProps) {
  const trackingNumber = visibleTrackingNumber(order);

  return (
    !!trackingNumber && (
      <>
        <span aria-hidden className="text-gray">
          |
        </span>
        <span className="font-light text-[#2b8bd4]">
          ТТН{" "}
          <span
            onClick={(event) => event.stopPropagation()}
            className="cursor-text font-medium tabular-nums select-all"
          >
            {trackingNumber}
          </span>
        </span>
      </>
    )
  );
}
