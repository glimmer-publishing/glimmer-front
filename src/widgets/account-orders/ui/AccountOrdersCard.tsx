"use client";

import { ReactNode, useId, useState } from "react";
import { formatHryvnia } from "@/entities/cart/lib/money";
import type { CustomerOrder } from "@/entities/order/model/types";
import { formatDate } from "@/shared/lib/date/formatDate";
import ArrowIcon from "@/shared/ui/icons/ArrowIcon";
import { STATUS_LOOK } from "../model/constants";
import AccountOrdersDetails from "./AccountOrdersDetails";
import AccountOrdersLine from "./AccountOrdersLine";
import AccountOrdersTracking from "./AccountOrdersTracking";

type AccountOrdersCardProps = {
  /* The order. */
  order: CustomerOrder;
  /* Whether it starts expanded. */
  isInitiallyOpen?: boolean;
  /* What goes beside each book, in line order, such as the review button. */
  lineActions?: ReactNode[];
};

/**
 * One order: number, date, status, tracking number and total, and,
 * expanded, its books, delivery, shipping date, payment and the amounts.
 */
export default function AccountOrdersCard({
  order,
  isInitiallyOpen = false,
  lineActions = [],
}: AccountOrdersCardProps) {
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);
  const bodyId = useId();
  const look = STATUS_LOOK[order.status];

  return (
    <article className="px-4 py-4 lg:px-6 lg:py-5 rounded-[12px] border border-gray bg-white">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={bodyId}
        onClick={() => setIsOpen((open) => !open)}
        className="cursor-pointer flex items-center justify-between gap-4 w-full text-left"
      >
        <div className="flex items-stretch gap-4">
          <span className={`w-1 rounded-full ${look.bar}`} />
          <div className="py-1">
            <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-[16px] lg:text-[20px] font-semibold">
                #{order.orderNumber}
              </span>
              <span className="text-[12px] lg:text-[13px] font-light text-placeholder">
                {formatDate(order.orderedAt)}
              </span>
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[13px] lg:text-[15px]">
              <span className={`font-semibold ${look.text}`}>{look.label}</span>
              <AccountOrdersTracking order={order} />
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 lg:gap-6">
          <div className="text-right">
            <p className="text-[11px] lg:text-[12px] font-light text-placeholder">
              Разом
            </p>
            <p className="text-[14px] lg:text-[18px] font-semibold whitespace-nowrap">
              {formatHryvnia(order.total)}&nbsp;грн
            </p>
          </div>
          <span className="flex items-center justify-center size-10 lg:w-14 lg:h-11 rounded-[12px] border border-gray">
            <ArrowIcon
              className={`size-5 transition duration-300 ease-in-out ${isOpen ? "rotate-180" : ""}`}
            />
          </span>
        </div>
      </button>
      {isOpen && (
        <div
          id={bodyId}
          className="mt-4 lg:mt-5 pt-4 lg:pt-5 border-t border-gray"
        >
          <ul className="flex flex-col gap-5 lg:gap-6">
            {order.lines.map((line, index) => (
              <li key={line.key}>
                <AccountOrdersLine line={line} action={lineActions[index]} />
              </li>
            ))}
          </ul>
          <AccountOrdersDetails order={order} />
        </div>
      )}
    </article>
  );
}
