/**
 * The parts of KeyCRM's order API the order mirror reads, as documented in
 * its OpenAPI spec (https://docs.keycrm.app/api.yaml). Times are UTC
 * "YYYY-MM-DD HH:MM:SS"; money is hryvnias as decimals. Every field is
 * optional in practice: KeyCRM leaves out what was never filled in.
 */

/* One line of an order, from `include=products`. */
export type KeyCrmOrderProduct = {
  name?: string | null;
  sku?: string | null;
  /* Price per unit. */
  price?: number | null;
  /* Price per unit actually charged. */
  price_sold?: number | null;
  quantity?: number | null;
};

/* Delivery, from `include=shipping`. */
export type KeyCrmShipping = {
  delivery_service_id?: number | null;
  tracking_code?: string | null;
  shipping_address_city?: string | null;
  shipping_address_zip?: string | null;
  shipping_secondary_line?: string | null;
  shipping_receive_point?: string | null;
  recipient_full_name?: string | null;
  recipient_phone?: string | null;
  /* "Дата доставки / відправки", e.g. "2023-04-21T00:00:00.000000Z". */
  shipping_date_actual?: string | null;
};

/* A payment, from `include=payments`. */
export type KeyCrmOrderPayment = {
  payment_method_id?: number | null;
  amount?: number | null;
  status?: string | null;
  description?: string | null;
};

/* An order with the includes the mirror asks for. */
export type KeyCrmFullOrder = {
  id: number;
  source_uuid?: string | null;
  status_id?: number | null;
  status_group_id?: number | null;
  grand_total?: number | null;
  total_discount?: number | null;
  promocode?: string | null;
  ordered_at?: string | null;
  created_at?: string | null;
  buyer?: {
    full_name?: string | null;
    email?: string | null;
    phone?: string | null;
  } | null;
  products?: KeyCrmOrderProduct[] | null;
  shipping?: KeyCrmShipping | null;
  payments?: KeyCrmOrderPayment[] | null;
};

/* KeyCRM's paginated list envelope. */
export type KeyCrmPage<T> = {
  total: number;
  current_page: number;
  per_page: number;
  data: T[];
  next_page_url?: string | null;
};

/**
 * The body of KeyCRM's "Відправити HTTP запит" automation on the order
 * status-change trigger. It is a custom body ("Вказати власні параметри"),
 * so it must be set in KeyCRM exactly as:
 *
 * {
 *   "id": {{ model.id }},
 *   "status_id": {{ model.status_id }},
 *   "status_group_id": {{ model.status_group_id }},
 *   "status_changed_at": "{{ model.status_changed_at|date('c') }}",
 *   "buyer_email": "{{ model.client_email }}",
 *   "tracking_code": "{{ model.tracking_code }}",
 *   "shipping_date_actual": "{{ model.shipping_date_actual ? model.shipping_date_actual|date('Y-m-d') : '' }}"
 * }
 *
 * The status time carries its offset (`date('c')`), the shipping date is
 * YYYY-MM-DD, and what was never filled in is an empty string.
 * https://help.keycrm.app/uk/process-automation-api-and-more/webhook-setup-in-keycrm
 */
export type KeyCrmStatusWebhook = {
  id: number;
  status_id: number;
  status_group_id: number;
  status_changed_at: string;
  /* The buyer's email; decides whether an order we lack is read in. */
  buyer_email: string;
  tracking_code: string;
  shipping_date_actual: string;
};
