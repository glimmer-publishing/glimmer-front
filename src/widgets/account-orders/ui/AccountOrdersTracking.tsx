"use client";

import {
  orderShippingDate,
  visibleTrackingNumber,
} from "@/entities/order/lib/orders";
import type { CustomerOrder } from "@/entities/order/model/types";
import { formatDate } from "@/shared/lib/date/formatDate";
import { NOT_SHIPPED_YET } from "../model/constants";

type AccountOrdersTrackingProps = {
  /* The order. */
  order: CustomerOrder;
};

/**
 * The row under the order's status: the tracking number (ТТН) as a blue
 * pill, from Готується до відправки until the order is received or
 * canceled, then the shipping date (see orderShippingDate). The date is a
 * blue pill only while the order is just accepted, when it is what the
 * customer waits for, and plain grey text otherwise. A click on the number
 * selects it for copying instead of toggling the card. Nothing renders when
 * the order has neither. Below lg the date reads «Відправимо …» or
 * «Відправлено …», so the pill fits on one line.
 */
export default function AccountOrdersTracking({
  order,
}: AccountOrdersTrackingProps) {
  const trackingNumber = visibleTrackingNumber(order);
  const shippingDate = orderShippingDate(order);

  return (
    (!!trackingNumber || !!shippingDate) && (
      <span className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] lg:text-[15px]">
        {!!trackingNumber && (
          <span className="px-3 lg:px-4 py-1 lg:py-1.5 rounded-full bg-[#e6f1fb] text-[#2b8bd4] font-semibold">
            ТТН{" "}
            <span
              onClick={(event) => event.stopPropagation()}
              className="cursor-text font-semibold tabular-nums tracking-wide select-all"
            >
              {trackingNumber}
            </span>
          </span>
        )}
        {!!shippingDate && (
          <span
            className={`whitespace-nowrap ${
              order.status === "accepted"
                ? "px-3 lg:px-4 py-1 lg:py-1.5 rounded-full bg-[#e6f1fb] text-[#2b8bd4] font-semibold"
                : "font-light text-placeholder"
            }`}
          >
            <span className="lg:hidden">
              {NOT_SHIPPED_YET.includes(order.status)
                ? "Відправимо "
                : "Відправлено "}
            </span>
            <span className="hidden lg:inline">
              {NOT_SHIPPED_YET.includes(order.status)
                ? "Орієнтовна дата відправки: "
                : "Дата відправки: "}
            </span>
            {formatDate(shippingDate)}
          </span>
        )}
      </span>
    )
  );
}
