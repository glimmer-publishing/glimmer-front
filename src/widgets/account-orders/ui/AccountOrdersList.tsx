import { ReactNode } from "react";
import type {
  CustomerOrder,
  CustomerOrderLine,
} from "@/entities/order/model/types";
import AccountOrdersCard from "./AccountOrdersCard";
import AccountOrdersEmpty from "./AccountOrdersEmpty";

type AccountOrdersListProps = {
  /* The customer's orders, newest first. */
  orders: CustomerOrder[];
  /* What goes beside a book, such as the review button. */
  lineAction?: (order: CustomerOrder, line: CustomerOrderLine) => ReactNode;
};

/**
 * "Мої замовлення": one collapsible card per order, the newest open.
 */
export default function AccountOrdersList({
  orders,
  lineAction,
}: AccountOrdersListProps) {
  return (
    <div>
      <h2 className="pb-4 lg:pb-6 mb-5 lg:mb-8 border-b border-gray text-[18px] lg:text-[24px] font-medium leading-[120%]">
        Мої замовлення
      </h2>
      {!orders.length && <AccountOrdersEmpty />}
      {!!orders.length && (
        <ul className="flex flex-col gap-4">
          {orders.map((order, index) => (
            <li key={order.orderNumber}>
              <AccountOrdersCard
                order={order}
                isInitiallyOpen={index === 0}
                lineActions={order.lines.map((line) =>
                  lineAction?.(order, line)
                )}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
