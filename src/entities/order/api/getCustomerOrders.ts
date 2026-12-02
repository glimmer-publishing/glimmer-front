import "server-only";
import { toCustomerOrder } from "../lib/toCustomerOrder";
import type { CustomerOrder, OrderOwner } from "../model/types";
import { selectOrdersByOwner } from "./db/selectOrdersByOwner";
import { fetchOrderProducts } from "./sanity/fetchOrderProducts";

/* A guard against an account with an unreasonable number of orders. */
const MAX_ORDERS = 200;

/**
 * The account's orders, newest first, as the cabinet shows them: the stored
 * orders joined with the catalog's current data for their books.
 */
export const getCustomerOrders = async (
  owner: OrderOwner
): Promise<CustomerOrder[]> => {
  const orders = await selectOrdersByOwner(owner, MAX_ORDERS);
  if (!orders.length) return [];

  const lines = orders.flatMap((order) => order.lines);
  const products = await fetchOrderProducts({
    ids: [...new Set(lines.flatMap((line) => line.productId ?? []))],
    skus: [...new Set(lines.map((line) => line.sku).filter(Boolean))],
  });
  return orders.map((order) => toCustomerOrder(order, products));
};
