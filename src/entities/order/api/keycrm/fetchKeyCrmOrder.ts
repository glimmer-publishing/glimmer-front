import "server-only";
import { requestKeyCrm } from "@/shared/api/keycrm/client";
import type { KeyCrmFullOrder } from "../../model/keycrm";
import { KEYCRM_ORDER_INCLUDES } from "./includes";

/* One KeyCRM order with everything the mirror needs. Throws when refused. */
export const fetchKeyCrmOrder = (id: number) =>
  requestKeyCrm<KeyCrmFullOrder>(
    `/order/${id}?include=${KEYCRM_ORDER_INCLUDES}`
  );
