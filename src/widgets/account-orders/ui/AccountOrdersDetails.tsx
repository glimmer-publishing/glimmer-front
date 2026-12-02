import { ReactNode } from "react";
import { orderShippingDate } from "@/entities/order/lib/orders";
import type { CustomerOrder } from "@/entities/order/model/types";
import { formatHryvnia } from "@/entities/cart/lib/money";
import { DeliveryType } from "@/shared/config/enums";
import { formatDate } from "@/shared/lib/date/formatDate";
import { NOT_SHIPPED_YET } from "../model/constants";

type AccountOrdersDetailsProps = {
  /* The order. */
  order: CustomerOrder;
};

/**
 * The expanded order's delivery, shipping date, payment and amounts. The
 * date is in blue while the order is only accepted, when it is what the
 * customer is waiting for; received and canceled orders show none (see
 * orderShippingDate). Imported orders may lack the goods total, delivery
 * service or payment; those rows are then left out.
 */
export default function AccountOrdersDetails({
  order,
}: AccountOrdersDetailsProps) {
  const { delivery } = order;
  const place =
    delivery.type === DeliveryType.COURIER
      ? delivery.address
      : delivery.branchNumber;
  const shippingDate = orderShippingDate(order);
  const recipient = [delivery.recipientName, delivery.recipientPhone]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="mt-5 lg:mt-6 pt-5 lg:pt-6 border-t border-gray grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-5">
        <AccountOrdersDetailsBlock title="Доставка">
          {!!delivery.service && (
            <p>
              {[delivery.service, delivery.type.toLowerCase()]
                .filter(Boolean)
                .join(", ")}
            </p>
          )}
          <p>{[delivery.city, place].filter(Boolean).join(", ")}</p>
          {!!recipient && <p className="text-placeholder">{recipient}</p>}
        </AccountOrdersDetailsBlock>
        {!!shippingDate && (
          <AccountOrdersDetailsBlock title="Відправлення">
            <p>
              {NOT_SHIPPED_YET.includes(order.status)
                ? "Орієнтовна дата відправки: "
                : "Дата відправки: "}
              <span
                className={
                  order.status === "accepted"
                    ? "font-semibold text-[#2b8bd4]"
                    : "font-medium"
                }
              >
                {formatDate(shippingDate)}
              </span>
            </p>
          </AccountOrdersDetailsBlock>
        )}
        {!!order.payment && (
          <AccountOrdersDetailsBlock title="Оплата">
            <p>{order.payment}</p>
          </AccountOrdersDetailsBlock>
        )}
      </div>
      <dl className="flex flex-col gap-3 md:pl-6 md:border-l md:border-gray text-[12px] lg:text-[15px]">
        {order.goodsTotal !== null && (
          <AccountOrdersAmount
            label="Вартість товарів"
            kopecks={order.goodsTotal}
          />
        )}
        {!!order.discount && (
          <AccountOrdersAmount
            label={
              order.promocode
                ? `Знижка (промокод ${order.promocode})`
                : "Знижка"
            }
            kopecks={-order.discount}
          />
        )}
        <div className="mt-1 pt-3 border-t border-gray">
          <AccountOrdersAmount label="Разом" kopecks={order.total} isTotal />
        </div>
      </dl>
    </div>
  );
}

type AccountOrdersDetailsBlockProps = {
  /* The block's heading. */
  title: string;
  /* Its lines. */
  children: ReactNode;
};

/* A small headed block of the details. */
function AccountOrdersDetailsBlock({
  title,
  children,
}: AccountOrdersDetailsBlockProps) {
  return (
    <div className="flex flex-col gap-0.5 text-[12px] lg:text-[14px] leading-[140%]">
      <h3 className="text-[12px] lg:text-[13px] font-semibold uppercase tracking-wide text-black">
        {title}
      </h3>
      {children}
    </div>
  );
}

type AccountOrdersAmountProps = {
  /* What the amount is. */
  label: string;
  /* Kopecks; negative for a discount. */
  kopecks: number;
  /* Draws it bold, as the total. */
  isTotal?: boolean;
};

/* One row of the amounts. */
function AccountOrdersAmount({
  label,
  kopecks,
  isTotal = false,
}: AccountOrdersAmountProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className={isTotal ? "font-semibold" : "font-light text-placeholder"}>
        {label}
      </dt>
      <dd
        className={`text-right ${isTotal ? "text-[15px] lg:text-[18px] font-semibold" : "font-medium"}`}
      >
        {`${kopecks < 0 ? "−" : ""}${formatHryvnia(Math.abs(kopecks))} грн`}
      </dd>
    </div>
  );
}
