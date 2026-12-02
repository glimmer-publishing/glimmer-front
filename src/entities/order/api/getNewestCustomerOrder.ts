import "server-only";
import type { OrderOwner } from "../model/types";
import { selectNewestOrder } from "./db/selectNewestOrder";

/* The account's newest order, for seeding its saved details, or null. */
export const getNewestCustomerOrder = (owner: OrderOwner) =>
  selectNewestOrder(owner);
