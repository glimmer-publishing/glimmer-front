import "server-only";
import type { StoredOrder } from "@/entities/order/model/types";
import { DeliveryService } from "@/shared/config/enums";
import { toCheckoutPhone } from "@/shared/lib/text/regex";
import { selectProfile } from "./db/selectProfile";
import { upsertProfile } from "./db/upsertProfile";

/**
 * Seeds a newly verified account's details from its newest order (the
 * caller reads it from the order entity), unless it already has some. The
 * contacts always carry over; a delivery location only when checkout's
 * pickers can use it (a Nova Poshta city with its Ref, or Укрпошта's free
 * text), since orders from KeyCRM have only a city name.
 */
export const seedAccountProfile = async (
  userId: string,
  order: StoredOrder | null
) => {
  if (!order || (await selectProfile(userId))) return;

  const [name = "", ...rest] = order.buyerName.split(/\s+/).filter(Boolean);
  const { delivery } = order;
  const hasUsableLocation =
    delivery.service === DeliveryService.UKRPOSHTA ||
    (delivery.service === DeliveryService.NOVA_POSHTA && !!delivery.cityRef);

  await upsertProfile(userId, {
    name,
    surname: rest.join(" "),
    phone: toCheckoutPhone(order.phone),
    deliveryService: delivery.service,
    deliveryType: delivery.type,
    city: hasUsableLocation ? delivery.city : "",
    cityRef: hasUsableLocation ? delivery.cityRef : "",
    branchNumber: hasUsableLocation ? delivery.branchNumber : "",
    address: hasUsableLocation ? delivery.address : "",
  });
};
