# CampusCart --- Application Architecture

## 1. Architecture Overview

CampusCart is a frontend-only Nuxt 4 application. It uses Vue
components, TypeScript, Tailwind CSS 4, Pinia, local mock data, and
simulated API operations.

The architecture separates presentation, page composition, shared state,
data definitions, and mock operations. It must remain simple enough for
an academic frontend project.

There is no production backend or database connection.

## 2. Approved Technology Stack

  -----------------------------------------------------------------------
  Layer                   Technology              Responsibility
  ----------------------- ----------------------- -----------------------
  Application framework   Nuxt 4                  Routing, layouts,
                                                  application lifecycle

  UI                      Vue 3                   Reactive components

  Language                TypeScript              Data and component
                                                  typing

  Styling                 Tailwind CSS 4          Utility styling and
                                                  responsive design

  State                   Pinia                   Shared frontend state

  Icons                   `@lucide/vue`           Interface icons

  Data                    Local mock data         Demonstration records

  Operations              Simulated API           Frontend-only
                                                  asynchronous operations
  -----------------------------------------------------------------------

Use the existing dependency versions and configuration. Do not add
packages or replace dependencies without identifying a real requirement.

## 3. High-Level Structure

The following is a logical target structure. Inspect the existing
repository before creating or moving files. Preserve working project
files and follow Nuxt 4 conventions.

``` text
campuscart/
├── app/
│   ├── app.vue
│   ├── app.config.ts
│   ├── assets/
│   │   └── css/
│   │       └── main.css
│   ├── components/
│   │   ├── shared/
│   │   │   ├── ui/
│   │   │   ├── feedback/
│   │   │   └── navigation/
│   │   ├── customer/
│   │   │   ├── layout/
│   │   │   ├── home/
│   │   │   ├── products/
│   │   │   ├── cart/
│   │   │   ├── checkout/
│   │   │   ├── account/
│   │   │   └── orders/
│   │   └── admin/
│   │       ├── layout/
│   │       ├── dashboard/
│   │       ├── products/
│   │       ├── categories/
│   │       ├── orders/
│   │       └── payments/
│   ├── layouts/
│   ├── pages/
│   ├── stores/
│   ├── composables/
│   ├── types/
│   └── utils/
├── docs/
├── public/
├── server/
│   └── api/
├── nuxt.config.ts
├── package.json
└── tsconfig.json
```

The `server/api` directory is optional and must only contain local
simulated endpoints. Do not connect it to an external service or
database. If client-side mock operations are sufficient, avoid
unnecessary server routes.

## 4. Application Layers

### 4.1 Pages and routing

Nuxt file-based routing defines customer and administrator pages. Pages
should compose layouts and reusable components rather than contain large
duplicated UI implementations.

Use route middleware only for frontend demonstration access behavior
where required. Do not describe it as production security.

### 4.2 Layouts

Use separate layout patterns for: - Customer shopping pages. -
Administrator pages. - Authentication or other focused pages where the
approved UX requires a distinct layout.

Keep layout responsibilities focused on navigation, page shell, and
shared page structure.

### 4.3 Components

Organize components into: - Shared UI and feedback components. -
Customer-specific shopping components. - Administrator-specific
management components.

Components should receive data through typed props and communicate user
actions through emitted events or appropriate composables/stores.

Avoid placing application-wide business logic inside generic visual
components.

### 4.4 Stores

Use Pinia for shared state that must be accessed by multiple pages or
components. Likely stores include: - Cart state. - Demonstration
session/account state. - Shared UI state only when genuinely needed.

Do not create a store for every component. Keep local-only state local.

### 4.5 Types

Define TypeScript types from the approved ERD image and requirements.
The uploaded `docs/campuscart_ERD.png` is authoritative and identifies
these 12 entities:

- `users`
- `addresses`
- `categories`
- `products`
- `carts`
- `cart_items`
- `orders`
- `order_items`
- `payments`
- `order_addresses`
- `inventory_movements`
- `order_status_history`

Preserve exact ERD field names and data types in frontend mock types.
The corrected names include `addresses.is_default`,
`orders.order_number` with `VARCHAR(50)`,
`inventory_movements.created_by`, and
`order_status_history.changed_by`.

The approved ERD is authoritative for exact fields, key names,
relationships, constraints, and status values. Do not infer missing
fields from page designs.

Use distinct types for view-only presentation models only when
necessary, and do not confuse them with ERD entities.

### 4.6 Mock data

Keep mock records in centralized modules. Use stable identifiers and
consistent relationships.

The product catalog contains the original 18 products and 4,982
additional deterministic campus-oriented products. Generated products
use the approved product fields, existing category IDs, stable product
IDs and SKUs, local image fallbacks, and repeatable stock and price
values. They are bundled mock data and are not written to browser
storage as a complete catalog.

Customer catalog pages retain 12 products per page and administrator
product pages retain 8. Inventory management displays 50 products per
page while filtering across the complete catalog.

Avoid: - Duplicating the same product in multiple files. - Hardcoding
business data inside components. - Inconsistent product prices or stock
values. - Order items that reference nonexistent products. - Payment
records that do not correspond to valid mock orders.

### 4.7 Simulated operations

Mock operations may use asynchronous functions to imitate loading and
success/failure behavior. They must remain local and clearly documented
as simulations.

Never: - Call a real payment service. - Process real money. - Claim that
a real payment was completed. - Connect to a production authentication
provider. - Connect to a database.

## 5. ERD Alignment

The uploaded `docs/campuscart_ERD.png` controls data modeling. Written
documentation must not override the ERD.

  Entity          Architectural responsibility
  --------------- ------------------------------------------
  `users`         Demonstration account and profile data
  `addresses`     Customer saved-address data
  `categories`    Product grouping
  `products`      Catalog and inventory display
  `carts`         Customer cart representation
  `cart_items`    Products and quantities in a cart
  `orders`        Simulated order records
  `order_items`   Product details associated with an order
  `payments`      Basic simulated/manual payment records
  `order_addresses` Order-specific address snapshot
  `inventory_movements` Documented stock movement records
  `order_status_history` Documented order-status history records

Do not infer enum values, constraints, nullability, defaults, or
relationships that are not visible in the approved ERD.

Do not add business entities for dashboards, notifications, banners,
analytics, or UI components unless the approved ERD explicitly includes
them. UI-only state does not require a database entity.

## 6. State and Data Flow

Expected customer flow:

1.  A page requests products from the centralized mock-data source or
    simulated API.
2.  Product components display the typed records.
3.  A customer action calls a store action or composable.
4.  The cart store updates its state.
5.  Cart and checkout views derive their totals from the same source of
    truth.
6.  A simulated checkout operation validates the required data.
7.  The operation creates consistent mock order, order-item, and payment
    records according to the approved model.
8.  Confirmation and order-history views display the resulting
    demonstration records.

Expected administrator flow:

1.  The administrator interface reads centralized mock records.
2.  Management forms validate input.
3.  A simulated operation updates the relevant local state/data source.
4.  Customer-facing views reflect applicable changes.
5.  The interface displays success or error feedback.

Avoid maintaining separate conflicting copies of the same records.

## 6.1 Shared persistence

The browser demonstration persists shared commerce records in the
existing versioned `campuscart.orders.v1` storage entry. It contains the
complete orders, order items, order-address snapshots, payments, order
status history, and inventory movements. The orders store is the
authoritative owner; administrator actions update these same records,
and customer order views select only records belonging to the signed-in
customer.

On migration, persisted rows are merged with the centralized mock data
by their existing entity IDs. Persisted versions take precedence over
seed records, while seed rows missing from storage remain available.
Legacy administrator and user-scoped order records are imported once
into the shared payload; the old administrator key is not used as a
second write target.

The existing versioned cart key stores a `cartsByUserId` collection.
Each cart action replaces only that customer's saved lines and, when a
mock cart record exists, updates only that cart's mock items. Cart-item
IDs are allocated against all known saved and mock items. Unauthenticated
browsing uses a separate `guest` bucket and never falls back to a seeded
customer ID. Whether guest checkout is allowed remains an unresolved
project decision; this isolation change does not define or test it.

The existing versioned account key stores the shared saved-address
collection. The account store filters it by the active customer and
allocates new address IDs against the complete collection. Legacy
single-customer address data is migrated while preserving the other
seeded customers' addresses.

Product stock and administrator catalog changes continue to use the
existing versioned catalog storage, but only changed products,
categories, and presentation overrides are written; the bundled product
seed remains stable mock data. Restoring catalog state merges those
overrides into the seed by product or category ID, preserving
unmodified seeded records and administrator-created products. Checkout
records stock movements in the shared commerce payload, and inventory
adjustments update stock and movement history through their respective
stores. These mechanisms remain browser-local demonstration
persistence and are not a production database.

### Inventory interpretation and unresolved decisions

The current frontend has used a low-stock boundary of five units. The
project requirements require documented thresholds but do not specify
the number; the shared inventory utility retains this existing
implementation value so that inventory filters, dashboard figures, and
reports agree. This records existing implementation behavior, not an
approved requirement; project-owner confirmation is needed to formally
settle the threshold.

The ERD declares `inventory_movements.order_id` as a foreign key and
`movement_type` as an enum, but it does not list enum values or state
whether `order_id` is nullable. Its drawn connector appears to join
`order_items` to `inventory_movements`, while the movement entity has no
`order_item_id`; the referenced entity and cardinality are therefore
ambiguous. The documentation also does not define how manual stock
changes map to those fields. Do not infer a new movement type, nullable
relationship, or substitute identifier without instructor approval.

The ERD and requirements identify product status as an enum without
listing its values or defining how status relates to stock. The
implementation currently exposes `available` / `out_of_stock` in the
product editor and changes status during stock updates at zero and
replenishment. Product creation and editing still allow status and stock
to be set independently. Preserve these existing behaviors; do not
reconcile them in other workflows until the relationship is approved.

## 7. Data Integrity Rules

-   Follow approved primary and foreign key relationships.
-   Use stable unique identifiers.
-   Ensure every cart item references a valid product.
-   Ensure every order item references a valid order and product
    according to the ERD.
-   Ensure payment records correspond to valid orders where required by
    the ERD.
-   Keep cart and order totals consistent.
-   Use the approved status values.
-   Do not invent shipping, tax, discount, or payment rules.
-   Format all displayed prices in Philippine Peso (₱).

## 8. Routing and Access

Routes must correspond to approved customer and administrator
functionality.

-   Keep route naming consistent.
-   Provide useful not-found handling.
-   Prevent dead navigation links.
-   Use demonstration role checks only where required.
-   Do not imply frontend route guards provide production authorization.
-   Ensure mobile navigation can reach the same approved destinations.

## 9. Styling Architecture

-   Keep global design tokens centralized.
-   Use the approved Tailwind CSS 4 integration.
-   Avoid conflicting legacy styling systems.
-   Use reusable component classes only where they improve
    maintainability.
-   Keep responsive styles close to the component or in a clear shared
    convention.
-   Do not scatter arbitrary brand color values throughout the
    application.

## 10. Error and Loading Handling

All simulated data operations should provide appropriate UI states: -
Loading. - Success. - Empty. - Validation error. - Operation error.

Errors should be understandable to users. Development diagnostics should
retain enough detail to help fix issues without exposing unnecessary
implementation details in the interface.

## 11. Quality and Verification

Use the existing scripts in `package.json`. At minimum, verify: - Nuxt
preparation/postinstall when relevant. - TypeScript type checking. -
ESLint. - Production build. - Customer and administrator route
availability. - Main shopping flow. - Simulated checkout. -
Administrator management interactions. - Responsive layouts. - Keyboard
navigation and reduced-motion behavior.

Do not claim a check passed unless it was actually run and its result
was reviewed.

## 12. Architecture Decision Rules

1.  Approved ERD and project requirements take priority.
2.  Keep the project frontend-only.
3.  Prefer existing installed tools and dependencies.
4.  Prefer simple reusable components over unnecessary abstractions.
5.  Keep mock data centralized and consistent.
6.  Do not invent business rules.
7.  Do not delete or replace existing project work without inspection
    and justification.

## 13. Backend integration readiness (current state)

CampusCart remains a frontend-only application. It has no database, active HTTP client, backend service, or production authentication/payment flow. The current runtime always uses the existing local mock implementation and works without an API server.

### 13.1 Current boundaries

- Pages and components compose UI and call Pinia stores.
- Pinia stores own workflow/business validation, shared reactive state, and the existing browser-local demonstration persistence.
- `app/services/mockRepositories.ts` provides the stores and simulated read service with access to centralized mock seed records.
- `app/services/mockApi.ts` supplies the existing delayed, local catalog, category, cart, account, order, and admin-summary reads. It does not send requests.
- `app/types/entities.ts` contains the shared ERD-shaped entities; `app/types/commerce.ts` contains frontend presentation/filter models.
- `app/types/api.ts` defines proposed request, success/error, pagination, and future domain service contracts. Current mock operations keep their existing raw return shapes; these contracts do not wrap or change current mock calls.
- Administrator pages read shared records from Pinia stores rather than importing mock datasets.

Some current store actions still update mock repository records in memory so existing views remain synchronized. The stores remain responsible for local persistence and the demo workflow. This is a practical migration seam, not a fully replaceable HTTP adapter; a future approved integration should migrate one domain at a time and preserve current user-facing behavior.

### 13.2 API configuration

`nuxt.config.ts` exposes `runtimeConfig.public.apiBaseUrl`, whose default is an empty string. `.env.example` contains only the blank `NUXT_PUBLIC_API_BASE_URL` variable. The setting is reserved for a future integration and is not read by current services. Setting it does not activate network access. Do not put credentials or secrets in public runtime config.

No HTTP adapter or API-selection flag is currently implemented. Mock mode is the only supported mode and remains the default. Do not add a silent mock-to-network fallback.

### 13.3 Future API/error behavior

The proposed contracts and endpoint shapes are in [API_CONTRACT.md](./API_CONTRACT.md). The response types support domain data, optional pagination/informational metadata, and errors with codes, messages, and field-level validation. Current mock methods preserve their existing raw values and validation behavior.

A future adapter must surface network unavailable, timeout, unauthorized, forbidden, not-found, validation, conflict, server, and malformed-response errors explicitly. Map field errors into existing forms. Never make frontend route guards or Pinia state the sole authorization mechanism.

### 13.4 Persistence migration boundary

Current browser storage is demonstration-only:

- `campuscart.catalog.v1`: changed catalog/category/presentation overrides; the complete deterministic 5,000-product seed stays bundled.
- `campuscart.cart.v1`: per-user and guest demonstration cart buckets.
- `campuscart.account.v1`: the shared local saved-address collection.
- `campuscart.orders.v1`: local orders, order items, address snapshots, payments, status history, inventory movements, and confirmation state.
- `campuscart.session.v1`, the `campuscart_session` cookie, and `campuscart.credentials.v1`: demonstration session/credential data; never production authentication.

Do not migrate or upload these records automatically. After backend ownership is approved, the server should become authoritative for persistent accounts, authentication/authorization, products/categories, carts, orders/items, address snapshots, payments, inventory/movements, validation, and business rules. Define how local demo state is retired before replacing any persistence.

### 13.5 Existing unresolved decisions

Keep existing frontend behavior until approved answers exist for the inventory movement FK target and nullability, manual movement types, product status/stock relationship, official low-stock threshold, guest checkout ownership, and payment rules. These remain documented in the requirements, API proposal, and handoff checklist. The ERD is unchanged.

See [BACKEND_INTEGRATION_MAP.md](./BACKEND_INTEGRATION_MAP.md) for all 12 entity responsibilities and [BACKEND_HANDOFF_CHECKLIST.md](./BACKEND_HANDOFF_CHECKLIST.md) for the future integration sequence and ownership boundaries.
