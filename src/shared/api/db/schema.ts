import {
  bigint,
  boolean,
  date,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import {
  DELIVERY_SERVICE_KEYS,
  DELIVERY_TYPE_KEYS,
  PAYMENT_KEYS,
} from "@/shared/config/enumKeys";

/**
 * The Postgres schema in Neon. Not marked server-only: drizzle-kit
 * (drizzle.config.ts) reads it outside Next. It holds table definitions only, no secret.
 *
 * The first four tables are Better Auth's own, with its field names as the
 * object keys (the adapter maps by key) and snake_case columns. The rest
 * are the storefront's: the saved checkout details and the order mirror.
 */

/* An account. `email` is stored lower-cased by Better Auth. */
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  /**
   * Ours, not Better Auth's: when the email's order history was pulled from
   * KeyCRM. Set once, so the pull runs once per account.
   */
  ordersSyncedAt: timestamp("orders_synced_at", { withTimezone: true }),
});

/* A signed-in browser. */
export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("session_user_id_idx").on(table.userId)]
);

/* A way to sign in: "credential" holds the password hash. */
export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", {
      withTimezone: true,
    }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", {
      withTimezone: true,
    }),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull(),
  },
  (table) => [index("account_user_id_idx").on(table.userId)]
);

/* Password reset tokens. */
export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)]
);

/**
 * The one saved set of checkout details of an account. Seeded from the
 * newest order when the email is verified, edited on /account/profile and
 * overwritten by each signed-in order.
 */
export const customerProfile = pgTable("customer_profile", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  name: text("name").notNull().default(""),
  surname: text("surname").notNull().default(""),
  phone: text("phone").notNull().default(""),
  /* Stable keys (shared/config/enumKeys), never the enums' labels. */
  deliveryService: text("delivery_service", { enum: DELIVERY_SERVICE_KEYS })
    .notNull()
    .default(""),
  deliveryType: text("delivery_type", { enum: DELIVERY_TYPE_KEYS })
    .notNull()
    .default(""),
  city: text("city").notNull().default(""),
  /* Nova Poshta's city Ref; empty for Укрпошта or an unpicked city. */
  cityRef: text("city_ref").notNull().default(""),
  branchNumber: text("branch_number").notNull().default(""),
  address: text("address").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/**
 * Our copy of a KeyCRM order. Written by checkout (with everything KeyCRM
 * never receives: product ids, base prices, Refs), kept current by the
 * KeyCRM webhook, and pulled from KeyCRM when an email is confirmed. An account sees the orders
 * whose `user_id` is its id or whose `email` is its verified email.
 */
export const customerOrder = pgTable(
  "customer_order",
  {
    /* Our id; also sent to KeyCRM as source_uuid for site orders. */
    id: uuid("id").primaryKey().defaultRandom(),
    keycrmId: bigint("keycrm_id", { mode: "number" }).notNull().unique(),
    /* The account that placed it while signed in, if any. */
    userId: text("user_id").references(() => user.id, {
      onDelete: "set null",
    }),
    /* Trimmed and lower-cased, so it compares with the account's email. */
    email: text("email").notNull().default(""),
    phone: text("phone").notNull().default(""),
    buyerName: text("buyer_name").notNull().default(""),
    recipientName: text("recipient_name").notNull().default(""),
    recipientPhone: text("recipient_phone").notNull().default(""),
    orderedAt: timestamp("ordered_at", { withTimezone: true }).notNull(),
    /* A CustomerOrderStatus (entities/order/model/types.ts). */
    status: text("status", {
      enum: [
        "accepted",
        "packing",
        "shipped",
        "returning",
        "received",
        "canceled",
      ],
    }).notNull(),
    keycrmStatusId: integer("keycrm_status_id"),
    /**
     * How current the KeyCRM fields are: the status change a webhook
     * reported, or when the order was read from KeyCRM. A webhook older than
     * this (a retry of an earlier change) is ignored.
     */
    keycrmAsOf: timestamp("keycrm_as_of", { withTimezone: true }),
    trackingCode: text("tracking_code"),
    /* KeyCRM's "Дата доставки / відправки", as YYYY-MM-DD. */
    shippingDate: date("shipping_date", { mode: "string" }),
    /* Stable keys (shared/config/enumKeys), never the enums' labels. */
    deliveryService: text("delivery_service", { enum: DELIVERY_SERVICE_KEYS })
      .notNull()
      .default(""),
    deliveryType: text("delivery_type", { enum: DELIVERY_TYPE_KEYS })
      .notNull()
      .default(""),
    city: text("city").notNull().default(""),
    cityRef: text("city_ref").notNull().default(""),
    branchNumber: text("branch_number").notNull().default(""),
    address: text("address").notNull().default(""),
    /* A PaymentKey; "online" when KeyCRM cannot tell card from ЄКнига. */
    payment: text("payment", { enum: PAYMENT_KEYS }).notNull().default(""),
    promocode: text("promocode"),
    /* Kopecks at base prices; null when KeyCRM never had them (orders from KeyCRM). */
    goodsTotal: integer("goods_total"),
    /* Kopecks: what the customer pays. */
    total: integer("total").notNull(),
    /* "site" for rows checkout wrote, "keycrm" for ones built from KeyCRM. */
    source: text("source", { enum: ["site", "keycrm"] }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("customer_order_email_idx").on(table.email),
    index("customer_order_user_id_idx").on(table.userId),
  ]
);

/* One book of a mirrored order; amounts in kopecks. */
export const customerOrderLine = pgTable(
  "customer_order_line",
  {
    id: serial("id").primaryKey(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => customerOrder.id, { onDelete: "cascade" }),
    position: integer("position").notNull(),
    /* The Sanity product id; null for lines from KeyCRM, matched by SKU. */
    productId: text("product_id"),
    sku: text("sku").notNull().default(""),
    title: text("title").notNull(),
    author: text("author"),
    quantity: integer("quantity").notNull(),
    /* Null when KeyCRM never had it (orders from KeyCRM). */
    basePrice: integer("base_price"),
    unitPrice: integer("unit_price").notNull(),
    /* YYYY-MM-DD, saved at checkout for a pre-order book. */
    preOrderShippingDate: date("pre_order_shipping_date", { mode: "string" }),
  },
  (table) => [index("customer_order_line_order_id_idx").on(table.orderId)]
);
