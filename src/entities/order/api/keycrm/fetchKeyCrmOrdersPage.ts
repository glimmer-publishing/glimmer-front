import "server-only";
import { requestKeyCrm } from "@/shared/api/keycrm/client";
import type { KeyCrmFullOrder, KeyCrmPage } from "../../model/keycrm";
import { KEYCRM_ORDER_INCLUDES, KEYCRM_PAGE_SIZE } from "./includes";

/**
 * One page of KeyCRM orders, oldest first, 50 per page, optionally only one
 * buyer email's. Throws when refused (a 429 included).
 */
export const fetchKeyCrmOrdersPage = (
  page: number,
  { buyerEmail }: { buyerEmail?: string } = {}
) => {
  const params = new URLSearchParams({
    include: KEYCRM_ORDER_INCLUDES,
    limit: String(KEYCRM_PAGE_SIZE),
    page: String(page),
    sort: "id",
  });
  if (buyerEmail) params.set("filter[buyer_email]", buyerEmail);

  return requestKeyCrm<KeyCrmPage<KeyCrmFullOrder>>(`/order?${params}`);
};
