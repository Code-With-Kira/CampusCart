# CampusCart — ERD to Frontend Integration Map

The approved [ERD](./campuscart_ERD.png) remains authoritative. This map describes the current frontend implementation and a proposed future service boundary; it does not add fields, entities, or relationships.

| ERD entity | Existing TypeScript interface | Current mock data | Current state/service owner | Related pages | Future API responsibility and unresolved concerns |
|---|---|---|---|---|---|
| `users` | `User` in `app/types/entities.ts` | `app/data/users.ts` | `auth` store for the demo session and credentials; `account` store for profile updates; mock repository provides seed access | Login, registration, profile, admin customers | `/auth`, `/account/profile`, `/admin/customers`. Never expose credential material. Backend authentication, account status enum, and role permissions require approval/security design. |
| `addresses` | `Address` | `app/data/users.ts` | `account` store and `campuscart.account.v1` persistence | Account addresses, checkout | `/account/addresses`; owner-scoped CRUD/default actions. Default-address constraints must follow the approved ERD/backend decisions. |
| `categories` | `Category` | `app/data/categories.ts` | `catalog` store; mock repository | Catalog filters, admin categories, dashboard | Public category listing and administrator management endpoints. Category status values and deletion/retention are not inferred. |
| `products` | `Product` | `app/data/products.ts`, `app/data/generatedProducts.ts` | `catalog` store and mock repository; changed values persist as overrides in `campuscart.catalog.v1` | Catalog, detail, cart, checkout, admin products, inventory | Public paginated catalog/detail and administrator create/edit. Keep all deterministic 5,000 bundled mock products in frontend mode. Product status/stock relationship is unresolved. |
| `carts` | `Cart` | `app/data/commerce.ts` | `cart` store; user-keyed `campuscart.cart.v1` persistence | Cart, checkout | Authenticated cart retrieval and lifecycle. Guest checkout/cart ownership and guest-to-user merge remain unresolved. |
| `cart_items` | `CartItem`; `CartLine` is a frontend view model | `app/data/commerce.ts` | `cart` store with `mockRepositories.cart`; saved items are isolated by user key | Catalog add actions, cart, checkout | Cart-item read/write endpoints. Quantity/stock validation and line merge behavior must be server authoritative and explicitly agreed. |
| `orders` | `Order` | `app/data/commerce.ts` | `orders` store and shared `campuscart.orders.v1` persistence | Checkout confirmation, customer history/details, admin orders, dashboard/reports | Customer-owned history/detail, admin listing/status change, atomic checkout. Status values/transitions and checkout retry semantics require approval. |
| `order_items` | `OrderItem` | `app/data/commerce.ts` | `orders` store and shared commerce persistence | Order details, administrator order details, reports | Created atomically with order; product name, quantity, unit price, and subtotal must reflect the approved snapshot rules. |
| `payments` | `Payment` | `app/data/commerce.ts` | `orders` store; admin payment status actions through `admin` store | Checkout, order detail, admin payments/reports | Read simulated payment records and apply only approved admin status actions. No payment gateway. Allowed methods/statuses and transitions remain constrained by approved project rules. |
| `order_addresses` | `OrderAddress` | `app/data/commerce.ts` | `orders` store and shared commerce persistence | Checkout confirmation, customer/admin order details | Persist immutable order delivery snapshot, distinct from saved addresses. Snapshot field rules follow the ERD. |
| `inventory_movements` | `InventoryMovement` | `app/data/commerce.ts` | `orders` store; stock changes initiated by `catalog`/`admin` stores and persisted in shared catalog/commerce keys | Checkout, admin inventory, dashboard/reports | Server-side movement creation with stock adjustment and checkout transaction. `order_id` target/nullability and manual movement enum values are unresolved; do not infer. |
| `order_status_history` | `OrderStatusHistory` | `app/data/commerce.ts` | `orders` store; administrator changes through `admin` store | Customer order details/history, admin orders/reports | Append history for approved status transitions. `changed_by` remains distinct from `inventory_movements.created_by`; allowed status/actor rules require approval. |

## Current boundaries

- `app/types/entities.ts` is the shared ERD-shaped entity definition. `app/types/commerce.ts` contains frontend request/filter and presentation models, not new ERD entities.
- `app/services/mockRepositories.ts` is the local seed-data boundary. `app/services/mockApi.ts` supplies the existing simulated asynchronous reads.
- Pinia stores remain the current owners of validation, workflow state, and browser persistence. Some demo mutations still update the in-memory mock repository so the other mock views stay synchronized; these are not remote service calls.
- Administrator pages now consume records through Pinia stores rather than importing mock datasets directly.
- Browser persistence is only demonstration data. No records are migrated or uploaded as part of this preparation.

## Migration notes

When a backend is approved, implement the typed service contracts in `app/types/api.ts` behind a service selection/plugin boundary and migrate store actions in bounded domains. Preserve current presentation models where useful, but map them explicitly to ERD response shapes. Replace local persistence only after defining ownership, loading/error states, and migration behavior. Do not switch to HTTP merely because `NUXT_PUBLIC_API_BASE_URL` is set; no HTTP adapter currently exists.
