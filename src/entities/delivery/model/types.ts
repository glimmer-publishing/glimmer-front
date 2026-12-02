import type { DeliveryService, DeliveryType } from "@/shared/config/enums";

/**
 * The delivery fields a form holds when it uses features/pick-delivery:
 * checkout and the saved checkout details both do. Only these fields are
 * read or written by the picker, so either form may hold more.
 */
export type DeliveryValues = {
  /* Unset until picked (the saved details may have none yet). */
  deliveryService?: DeliveryService;
  deliveryType?: DeliveryType;
  city: string;
  /* Nova Poshta's Ref of the picked city; empty for Укрпошта. */
  cityRef: string;
  /* Branch or parcel locker, or Укрпошта's index; empty for courier. */
  branchNumber: string;
  /* Street address for courier delivery. */
  address: string;
};

/* One pickable entry of the city or branch dropdown. */
export type DeliveryLocationOption = {
  key: string;
  description: string;
};
