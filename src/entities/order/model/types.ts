import type { PaymentKey } from "@/shared/config/enumKeys";
import type { DeliveryService, DeliveryType } from "@/shared/config/enums";

/**
 * What the customer sees an order as. The KeyCRM statuses map onto these:
 * new, Прийнято and waiting_for_prepayment are accepted; Створена накладна
 * is packing; У дорозі and У відділенні are shipped; Повертається is
 * returning; completed is received; canceled and Повернення прийнято are
 * canceled.
 */
export type CustomerOrderStatus =
  "accepted" | "packing" | "shipped" | "returning" | "received" | "canceled";

/* One book of a customer's order; amounts in kopecks. */
export type CustomerOrderLine = {
  /* Unique within the order, even when a book repeats. */
  key: string;
  title: string;
  author?: string | null;
  /* The cover, or null when the book is gone from the site. */
  mainImage: string | null;
  quantity: number;
  /* Price before the discount; null for orders from KeyCRM, which lack it. */
  basePrice: number | null;
  /* Price the customer paid for one copy. */
  unitPrice: number;
  /* The book's page, or null when the book is no longer on the site. */
  product: { slug: string; categorySlug: string } | null;
  /**
   * The book's pre-order shipping date: saved at checkout, and replaced by
   * Sanity's current date while the book is still a pre-order, so a moved
   * date shows on old orders too.
   */
  preOrderShippingDate?: string | null;
};

/* Who receives the parcel and where it goes. */
export type CustomerOrderDelivery = {
  /* Empty when KeyCRM does not say (some orders from KeyCRM). */
  service: DeliveryService | "";
  type: DeliveryType | "";
  city: string;
  /* Branch or parcel locker; empty for courier delivery. */
  branchNumber: string;
  /* Street address; empty for branch delivery. */
  address: string;
  recipientName: string;
  recipientPhone: string;
};

/**
 * An order as the customer's account shows it: the original order, with the
 * status, tracking number and shipping date KeyCRM reports later.
 */
export type CustomerOrder = {
  orderNumber: string;
  /* ISO date, Kyiv time. */
  orderedAt: string;
  status: CustomerOrderStatus;
  lines: CustomerOrderLine[];
  /* Kopecks: the books at their base prices; null when unknown (orders from KeyCRM). */
  goodsTotal: number | null;
  /* Kopecks: everything taken off, promo code included. */
  discount: number;
  promocode?: string | null;
  /* Kopecks: what the customer paid or pays. */
  total: number;
  /* The payment as the customer sees it; empty when unknown. */
  payment: string;
  delivery: CustomerOrderDelivery;
  /* Nova Poshta or Укрпошта tracking number (ТТН), once the parcel has one. */
  trackingNumber?: string | null;
  /**
   * KeyCRM's "Дата доставки / відправки", which managers fill in by hand.
   * Ignored when the order has a pre-order book.
   */
  shippingDate?: string | null;
};

/* Whose orders are read: the account id and its verified email. */
export type OrderOwner = { id: string; email: string };

/* One book of an order as the mirror keeps it; amounts in kopecks. */
export type MirroredOrderLine = {
  /* The Sanity product id; null for lines from KeyCRM, matched by SKU. */
  productId: string | null;
  sku: string;
  title: string;
  author: string | null;
  quantity: number;
  /* Null when KeyCRM never had it (orders from KeyCRM). */
  basePrice: number | null;
  unitPrice: number;
  /* YYYY-MM-DD, saved at checkout for a pre-order book. */
  preOrderShippingDate: string | null;
};

/**
 * An order as the mirror keeps it: written by checkout (with what KeyCRM
 * never receives) or built from KeyCRM's data (the webhook, the sync at email verification).
 */
export type MirroredOrder = {
  keycrmId: number;
  /* The account that placed it while signed in, if any. */
  userId: string | null;
  /* Trimmed and lower-cased. */
  email: string;
  phone: string;
  buyerName: string;
  recipientName: string;
  recipientPhone: string;
  orderedAt: Date;
  status: CustomerOrderStatus;
  keycrmStatusId: number | null;
  /**
   * How current the KeyCRM fields are (the reported status change, or when
   * the order was read); null until KeyCRM has said anything.
   */
  keycrmAsOf: Date | null;
  trackingCode: string | null;
  /* KeyCRM's "Дата доставки / відправки", YYYY-MM-DD. */
  shippingDate: string | null;
  delivery: {
    service: DeliveryService | "";
    type: DeliveryType | "";
    city: string;
    /* Nova Poshta's city Ref; empty for Укрпошта or orders from KeyCRM. */
    cityRef: string;
    branchNumber: string;
    address: string;
  };
  payment: PaymentKey;
  promocode: string | null;
  /* Kopecks at base prices; null when unknown (orders from KeyCRM). */
  goodsTotal: number | null;
  /* Kopecks: what the customer pays. */
  total: number;
  /* "site" when checkout wrote it, "keycrm" when built from KeyCRM. */
  source: "site" | "keycrm";
  lines: MirroredOrderLine[];
};

/**
 * What KeyCRM's status webhook carries: the status, ТТН and shipping date,
 * stamped with when the status changed.
 */
export type KeyCrmStatusFields = Pick<
  MirroredOrder,
  "status" | "keycrmStatusId" | "trackingCode" | "shippingDate"
> & { keycrmAsOf: Date };

/**
 * What KeyCRM owns of an order: what a manager changes after it is placed.
 * An order checkout wrote gets only these from KeyCRM. A contact KeyCRM
 * left empty is absent, so it never blanks the one we have.
 */
export type KeyCrmOwnedFields = Pick<
  MirroredOrder,
  "status" | "keycrmStatusId" | "keycrmAsOf" | "trackingCode" | "shippingDate"
> &
  Partial<Pick<MirroredOrder, "email" | "phone">>;

/* A mirrored order read back, with stable keys for its lines. */
export type StoredOrder = Omit<MirroredOrder, "lines"> & {
  lines: (MirroredOrderLine & { key: string })[];
};

/* A book of an order as the catalog has it now. */
export type OrderProduct = {
  id: string;
  sku: string | null;
  /* The book's page, or null when it has none. */
  page: { slug: string; categorySlug: string } | null;
  mainImage: string | null;
  isPreOrder: boolean;
  preOrderShippingDate: string | null;
};
