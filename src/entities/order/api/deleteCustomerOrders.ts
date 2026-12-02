import "server-only";
import type { OrderOwner } from "../model/types";
import { deleteOrdersByOwner } from "./db/deleteOrdersByOwner";

/**
 * Deletes our copies of the account's orders: those it placed, and those
 * with its email that no other account placed. KeyCRM keeps its own;
 * linkOrdersByEmail brings them back if the same email registers again.
 */
export const deleteCustomerOrders = (owner: OrderOwner) =>
  deleteOrdersByOwner(owner);
