# Storefront architecture

> **Status: migrated (2026-11-26).** Every page is a thin route over a
> `views/` slice. Nothing of the old structure is left: `src/` holds only
> `app/` and the five layers.

Rewritten 2026-11-24. It replaces the 2026-11-15 proposal (`server/`,
`models/`, `elements/`, `components/`), which was never applied.

---

## Layers

```
src/
  app/        routes and route handlers: adapters only
  views/      one slice per page: the page component, its loader, page-only hooks and logic
  widgets/    composed blocks reused across pages (products, cart, header)
  features/   things a user does (toggle a favorite, add to cart, check out),
              and outputs other systems consume (the Merchant feed)
  entities/   domain objects: types, reads, client stores, pure logic; no UI
  shared/     no domain: Sanity client, UI kit, URL helpers, config
```

A **slice** is one folder in a layer (`entities/product`, `views/category`).
Inside a slice, code is split by segment: `ui/`, `api/` (data access:
server reads, queries, route clients), `hooks/` (every React hook, including
the ones that call our routes), `model/` (types, stores, `constants.ts`),
`lib/` (pure logic). `shared/` has the same segments plus `providers/`
(`QueryProvider`).
Entities have no `ui/` segment: lint rejects JSX there. How an entity looks
is a widget or view; what a user does with it is a feature.

A slice that reads Sanity keeps its GROQ in `api/queries.ts`, next to the
reads that use it. Fragments every product query shares (`genresProjection`,
the discount window) live in `shared/api/sanity/fragments.ts`. The feed
query is `features/feed`'s; the search query is
`features/search-products`'.

### Import rules

1. A slice imports only from **layers below** its own, never from another
   slice of the same layer.
2. Import **straight from the file** that defines the name
   (`@/widgets/products/ui/ProductCard`). There are no `index.ts` barrels and
   nothing is re-exported: a barrel imported by a client component is bundled
   whole, so it drags in code the page never uses.
3. Inside a slice, imports are **relative**.
4. Every file that only makes sense on the server (the Sanity client, entity
   reads, view loaders) starts with `import "server-only"`, so the build
   fails if a client component reaches it.

`npm run lint` enforces 1 and 3 with `no-restricted-imports` (see
`eslint.config.mjs`); `server-only` enforces 4 at build time.

### Where former root modules went

- Helpers: `shared/lib`, grouped by topic: `searchParams/` (generic URL
  param helpers only), `date/`, `analytics/`, `images/`,
  `text/` (HTML escaping, regexes, `pluralizeUk`), `price/` (`getDiscount`,
  the one rule for "on sale" used by cards, the product page, metadata, the
  cart pricing and the feed), `animation/`, `routing/`, `form/` (the yup
  fields several forms share, `FIELD_ERRORS`, `PASSWORD_LENGTH`, and
  `validateForm` for server actions). Shared hooks:
  `shared/hooks`. Constants and enums: `shared/config`.
- Environment variables: read only in `shared/config`. `env.ts` has
  `publicEnv` (NEXT_PUBLIC_* values, safe in any bundle) and the
  `isProduction` gate; `serverEnv.ts` (`import "server-only"`) has every
  secret. Nothing else reads `process.env`.
- Domain types live in their entity: `Product` in `entities/product`,
  `Review` in `entities/review`, banners in `entities/banner`, Instagram
  posts in `entities/instagram-post`. Entities may import each other's
  types with `import type`, never values (see below).
- Domain helpers (series, average rating, the product-to-analytics mapping,
  `productHref`) live in `entities/product/lib`; `shared/lib/ecommerceTracking` only knows
  a generic `TrackedItem`.
- The UTM store: `entities/utm`.
- Catalog slugs that are not Sanity categories (`promo`, `all`) and the
  fiction category slug: `entities/category/model/constants.ts`.
- There is one Sanity client and one cache tag, in `shared/api/sanity`.

The root layout composes `widgets/header` (which composes
`features/search-products`, and takes `widgets/cart`'s `CartHeaderSlot` as
its `cart` slot),
`widgets/footer`, `features/track-utm`, and the analytics tags in
`shared/ui/analytics`, which it renders only when `isProduction`.

## Data

| Layer | Holds |
| --- | --- |
| `shared/api` | raw clients (`sanityFetch`, `fetchSanityDataServer`) |
| `entities` | reads (`getCategory`, `getProductSelection`, `getProductsBySlugs`), client stores (favorites), client queries over our own routes (`useFetchListingBySlugs`) |
| `features` | user actions and writes; read-only outputs for other systems (`features/feed`) |
| `views` | the page loader (`loadCategoryView`), composing entity reads; home is the exception, one combined query of its own in `views/home/api`. The props a loader returns are typed in the view's `model/types.ts`, never in `ui/` |
| `widgets` | usually no data access: data comes in as props |
| `app` | adapters: route files and route handlers call one loader or read |

**Fetching:**

- The default is a Server Component reading `searchParams`, with `Suspense`
  for slow sections.
- No Server Actions for reads.
- Data that exists only in the browser (favorites are slugs in
  `localStorage`) goes through TanStack Query, calling a narrow route of our
  own (`GET /api/products?slug=…`). `QueryProvider`
  (`shared/providers`) sits in the root layout.
- The browser calls our routes with `fetch` through
  `shared/api/http/fetchJson.ts` (`fetchJson`, `postJson`), which throws on
  a non-2xx status. No axios.
- A hook that loads data says so: `useFetch…` (`useFetchCartQuote`,
  `useFetchNovaPoshtaCities`). It lives in `hooks/`, not `api/`.

### URL params: parse once at the edge

- `app/**/page.tsx` is the only place raw `searchParams` exist, and it parses
  them right away.
- Whoever owns a param defines its parser, in its entity's `lib/`:
  - `entities/product/lib/listingParams.ts`: `filter`, `sort`, `page`
    (`parseListingParams`, `listingHref`).
  - `entities/category/lib/categoryParams.ts`: `subcategory`, the genre tab
    (`parseCategoryParams`, `categoryHref`, `categoryPageHref`).
  - `entities/cart/lib/cartQuoteParams.ts`: `GET /api/cart`'s `item` and
    `promo`.
  - `entities/product/lib/recommendationsParams.ts` and
    `productsBySlugsHref` in `listingParams.ts`: the `GET /api/recommendations`
    and `GET /api/products` URLs.
  - `entities/utm/lib/utmParams.ts`: the UTM keys.
- Only the generic helpers are in `shared/lib/searchParams/urlParams.ts`
  (`toUrlSearchParams`, `withParams`, `readListParam`). Every query string
  is built with them, never with a hand-written `append` loop.
- Everything below `app/` takes typed params. Links are built from typed
  values: the page's own params make a `baseHref` (`categoryHref`), and
  `listingHref` puts the listing's params on top.
- `listProducts` returns the resolved choices as `listing.params`, with
  defaults left out, so a value the listing rejected never travels into a
  link.
- Exception: `/favorites` is a static page, so its client component is the
  edge and parses `useSearchParams()` itself.

**Route handlers stay thin too:** parsing, validation and building the
response body live in the slice that owns them, e.g. `features/feed`
(the Merchant feed XML), `features/checkout/lib/parseMonopayWebhook.ts`,
`features/callback/lib/buildCallbackMessage.ts` and
`features/write-review/api/buildReviewMessage.ts` (the Telegram texts; the
review one reads the product in `api/` and formats it with
`lib/formatReviewMessage.ts`). Form schemas are constants in `model/schema.ts`
(`callbackSchema`, `writeReviewSchema`), and the form values are their
`yup.InferType`.

## Services and repositories (api/)

Added 2026-12-02 (task 017). It applies to `entities/account`,
`entities/order`, `entities/delivery`, `features/auth` and
`features/account-settings`. **TODO:** move the older slices to it as well;
until then they keep one `api/queries.ts` and reads that call Sanity
directly.

```
<slice>/api/
  db/ sanity/ keycrm/ http/ email/ betterAuth/   repositories: one call per file
  getCustomerOrders.ts  saveProfile.ts …         services: one action per file
```

- **Repositories** live in `api/<source>/<name>.ts`, with one call to one
  system per file.
  - **Names** say what the call does to that source: `select…`, `insert…`,
    `upsert…` or `delete…` for the database; `fetch…` for Sanity, KeyCRM or
    one of our routes; `request…` for a Better Auth browser call;
    `send…Letter` for email.
  - **Imports:** only the raw client from `shared/api/<source>`, the types,
    and same-folder helpers.
  - **Mapping:** the mapper from a raw row or result to a domain type lives
    in the same file, or in a helper in the same folder (`api/db/toStoredOrder.ts`).
    Raw rows never leave `api/<source>/`.
  - **No business rules:** no status guessing, no logging, no
    production gate.
- **Services** live at the root of `api/` and do one business action per
  file (`getCustomerOrders`, `applyKeyCrmStatusChange`, `saveProfile`).
  - A service may be a one-line pass-through or real orchestration.
  - It may call other services in its slice, or services from lower layers.
  - Server-only services start with `import "server-only"`. Server actions
    (`"use server"`) and browser services (`"use client"`) are services too.
- **The rule:** code outside a slice's `api/` imports only services. That
  covers UI, hooks, views, route handlers and other slices. `npm run lint`
  enforces it with the `repositoryImports` pattern in `eslint.config.mjs`.
- **One exception: `entities/account/api/betterAuth/auth.ts`.** The Better
  Auth instance is the account slice's own configured client. Its callbacks
  (verification and reset letters, the `hooks.before` rule that drops an
  unconfirmed account on a new sign-up) call the slice's `db/` and `email/`
  repositories, so it imports across `api/<source>/` folders and holds that
  one rule. Nothing else may; lint cannot see relative imports, so keep it
  that way by review.
- **Raw clients:** `shared/api/*` holds raw clients only (the Sanity client,
  `db`, `requestKeyCrm`, `authClient`, `sendActionEmail`).
- **Schema:** `shared/api/db/schema.ts` stays one file, because drizzle-kit
  needs it.

## Accounts

Added 2026-12-01 (task 017). Email and password accounts with Better Auth,
over Neon Postgres through Drizzle (`drizzle-orm/neon-http`).

"Continue with Google / Facebook" (added 2026-12-14) is always on: the
`GOOGLE_CLIENT_*` and `FACEBOOK_CLIENT_*` variables are required in every
environment (`scripts/check-env.mjs`). An email the provider does not vouch for
(always the case with Facebook) gets our confirmation letter before any
session, and an existing account is joined only by a provider that vouches
for the email (Google). OAuth callback: `/api/auth/callback/<provider>`.

- **Database:** `shared/api/db/schema.ts` (Better Auth's tables, then
  `customer_profile`, `customer_order`, `customer_order_line`), migrations in
  `drizzle/` (`npm run db:generate`, applied per Neon branch by the human
  with `npm run db:migrate:preview`, then `db:migrate:production`). The
  schema file is not server-only: drizzle-kit reads it.
- **Slices:**
  - `entities/account`: the Better Auth instance (`api/betterAuth/auth.ts`,
    reached through services such as `getCurrentAccount`, `requireAccount`
    and `authRouteHandlers`), the saved checkout details
    (`getAccountProfile`, `saveAccountProfile`, `seedAccountProfile`), the
    auth letters (`api/email/`), the browser's session reads and the
    signed-in hint store. Route: `app/api/auth/[...all]`.
  - `entities/order`: the order mirror (`api/db/`), the KeyCRM reads
    (`api/keycrm/`), the catalog lookup (`api/sanity/fetchOrderProducts.ts`),
    the KeyCRM mapping (`lib/keycrmOrder.ts`), webhook parsing and the
    display rules (`lib/orders.ts`, `lib/toCustomerOrder.ts`). Checkout
    depends on it for a guest order too (`saveCheckoutOrder`), never on
    `entities/account` for that.
  - `entities/delivery`: the delivery value type, Nova Poshta lookups and
    their hooks. `features/pick-delivery` is the picker UI (`PickDelivery`),
    passed as a slot into the checkout form and the profile form.
  - `features/auth`: every auth action as a service over a Better Auth
    browser call in `api/http/` (`signIn`, `signUp`, `signOut`,
    `setNewPassword`, …), sign-out (`AuthSignOut`, the account shell's slot),
    the signed-in hint (set with the store's `setSignedIn` after a
    password sign-in, a confirmed email, or before a Google or Facebook
    redirect), and `api/setUpVerifiedAccount.ts`, which composes the order
    and account entities once per verified account.
  - `features/account-settings`: profile save and `deleteAccount` (which
    deletes the account's order copies, then the account), both server
    actions.
- **Entities never import each other's values,** so work that needs two of
  them happens in a feature or route:
  - `setUpVerifiedAccount` pulls the email's orders from KeyCRM and seeds
    the saved details, **once per account** (`markOrdersSynced` sets
    `user.orders_synced_at` atomically; a failed pull is logged, not
    repeated). It runs from the
    confirmation link's callback `app/api/account/verified` and from both
    account pages, so a landing without a session (a mail scanner opened
    the link first) still gets it, and reloading cannot repeat the KeyCRM
    calls;
  - deletion is `deleteAccount`, not a Better Auth hook.
- **Required variables:** `scripts/check-env.mjs` (`prebuild`) fails the
  build without them, so the code has no "accounts off" branch.
- **Caching rule:** only `/account/*`, route handlers and server actions
  read the session. Everything else gets it in the browser through
  `entities/account/hooks/useAccountSession`, which asks nothing until this
  browser has signed in once (the `glimmer-signed-in` hint). Never read the
  session in the root layout or a shared page.
- **Browser account reads need no manual cache work.** The session check
  is keyed on the hint and dropped once unread; the profile is not cached.
  Signing in or out is only `setSignedIn` on the hint store.
- **Orders** come from our mirror, never live from KeyCRM. Three paths write
  it:
  - checkout (`createOrder` → `saveCheckoutOrder`);
  - KeyCRM's status automation, calling `POST /api/keycrm/webhook` with
    the status, ТТН, shipping date and buyer email in its body
    (`applyKeyCrmStatusChange`). It reads the order from KeyCRM only when
    we have no row for it and the buyer has a verified account.
    `keycrm_as_of` makes a late retry a no-op;
  - the one-time sync per verified account (`linkOrdersByEmail`, from
    `setUpVerifiedAccount`), which pulls that email's history from KeyCRM.
    There is no bulk backfill.

  Both KeyCRM reads go through `mirrorKeyCrmOrder`, which only inserts an
  order we lack; a row that exists (from checkout or an earlier read) is
  kept current by the webhook alone.

  All three share `entities/order/lib/keycrmOrder.ts` and the
  `entities/order/api/db/` repositories. An account sees the orders whose
  `user_id` is its own or whose email is its verified email.

## Composition

**Slots over imports.** A block leaves slots and a higher layer fills them,
so it never imports the features it shows:

```tsx
// widgets/products/ui/ProductList.tsx
<ProductCard
  product={product}
  topAction={<ToggleFavorite slug={product.slug} />}
  action={<AddToCart product={product} />}
/>
```

**Route files stay thin:** read params, call the view's loader, render the
view, or `notFound()`.

```tsx
const [{ category }, query] = await Promise.all([params, searchParams]);
const view = await loadCategoryView(
  category,
  parseListingParams(query),
  parseCategoryParams(query)
);
if (!view) notFound();
return <CategoryView {...view} />;
```

The same rule joins slices of one layer that may not import each other:
the root layout passes `widgets/cart`'s `CartHeaderSlot` into `widgets/header`
as its `cart` slot, and the checkout view passes the cart widget's list and
totals into `features/checkout`'s form (`cartList`, `renderTotal`).

**Types across entities.** An entity owns its types, and another entity
may `import type` them (a category's `Product[]`). Lint allows only
type-only imports between entities (`allowTypeImports` on the TypeScript
`no-restricted-imports`): types are erased at build time, so no runtime
coupling appears.

## Conventions

- Every component in a slice is named after the slice:
  `views/home` has `HomeHero`, `widgets/footer` has `FooterInfo`,
  `features/checkout` has `CheckoutDelivery`, `features/edit-cart` has
  `EditCartRemove`. A name alone tells where it lives. Shared UI is named
  after its folder (`shared/ui/form`: `FormInput`, `FormRadioInput`). Hooks
  and types are named for what they are (`useSubmitOrder`, `OrderSummary`).
- Animation imports come from `motion/react` (client components) or
  `motion/react-client` (server components), never `framer-motion`, which is
  only `motion`'s own dependency. Lint rejects it.
- A segment only imports from segments that do not import it back: `hooks/`
  and `api/` never import from `ui/`. Types go in `model/types.ts` and
  constants in `model/constants.ts`.
- `type`, never `interface` (the one exception is the global `Window`
  augmentation, which has to be an interface).
- Unions that mean something get a name: `ProductStatus`, `PromoStatus`.
- Every query lives in its slice's `api/queries.ts`, never inline in a read.
- Every exported declaration (component, hook, read, type, constant) has
  a doc comment; components get a `/** */` block, props one-line `/* */`
  docs.
- A comment longer than one line is always a `/** */` block, one ` * ` per
  line, never `/* */` over several lines or a run of `//` lines.
- No JSX in variables: extract a small component instead.
- Conditionals are `cond && <X />`, with numbers coerced by `!!`.
- No classes.

## Migration order

No big-bang restructure.

1. **Checkout and open routes: done (2026-11-25).** The order is placed by
   one server action, `features/checkout/api/createOrder.ts`. It validates
   the form with the schema the browser also uses, re-prices the cart from
   Sanity past the API CDN (`entities/cart/api/quoteCart.ts`, pure rules in
   `entities/cart/lib/pricing.ts`, integer kopecks), checks the promo code
   and payment rules, then creates the KeyCRM order, notifies Telegram,
   emails the customer and creates the MonoPay invoice for the amount it
   computed. If the total differs from the one the customer saw, nothing is
   created. The cart in localStorage is `{ id, quantity }` plus a promo code;
   everything it shows comes from `GET /api/cart`. `/api/keycrm`,
   `/api/send-email`, `/api/monopay/invoice` and `/api/sanity` are gone;
   `/api/telegram` takes typed form fields only. Integrations live in
   `shared/api/{keycrm,monopay,telegram,email,nova-poshta}`.
2. **Remaining pages: done (2026-11-26).** Home, product, contacts,
   delivery, the legal pages and not-found are `views/` slices; the header
   and footer are widgets; `src/components/` is deleted with every
   duplicate it held. Slices it added:
   - views: `home`, `product`, `contacts`, `delivery`, `privacy-policy`,
     `public-contract`, `return-policy`, `not-found`
   - widgets: `header`, `footer`, `products` (card, grid, slider and the
     slider section, formerly `product-grid`), `cart` (list, line, totals,
     modal, header cart)
   - features: `callback`, `write-review`, `search-products`, `track-utm`,
     `edit-cart` (quantity, remove, clear), `begin-checkout`;
     `add-to-cart` gained the product-page button (every buy button shares
     `useAddToCartFlight`, since renamed `hooks/useAddToCartWithAnimation`),
     `toggle-favorite` a `size` prop
   - entities: `review`, `banner`, `reviewed-product`, `utm`; `category`
     gained the menu read and `categoryHref`, which every category link now
     uses
   - shared: `ui/swiper`, `ui/image-viewer`, `ui/rating-field`,
     `ui/analytics`, `lib/useScreenWidth`, `lib/useImageTap` (both since
     moved to `shared/hooks`)
3. **Stores: done (2026-11-26).** The viewed-books history is
   `entities/reviewed-product`, slugs only, with cards fetched through
   `GET /api/products` like favorites. The UTM store is `entities/utm`,
   read by both `features/track-utm` and `features/checkout`.
4. **Before auth:** Sanity TypeGen, then the generated types replace the
   hand-written entity types. The legacy root modules are all folded in (2026-11-26).

Unit tests on pricing are the highest-value tests to add: pure logic, where
the money is.

## Known issues found during the review

Recorded 2026-11-15. Fixed 2026-11-25 by the checkout migration: the
client-set invoice amount, the open KeyCRM, email and Telegram routes, the
unchecked webhook amount (now compared with the KeyCRM order total), the
winter-time bug, the raw payment-method strings and the webhook's Telegram
URL. Still open:

- The Sanity dataset is public, so promo codes are readable through Sanity's
  public API. The storefront no longer trusts anything the browser says
  about them, but they cannot be kept secret.
- Order submission has no rate limiting.
- `shared/api/nova-poshta/client.ts` falls back to
  `NEXT_PUBLIC_NOVA_POSHTA_API_KEY` (read on the server only). Remove the
  fallback once `NOVA_POSHTA_API_KEY` is set in Vercel for both scopes.
- Payment and delivery enums (`shared/config/enums.ts`) double as the label the
  customer sees and the value KeyCRM stores, so changing the wording changes
  CRM data. Split them into stable keys with label and KeyCRM maps.
- Two MonoPay callbacks for one order racing on different server instances
  can still both record the payment; on one instance they are serialized.
