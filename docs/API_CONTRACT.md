# CampusCart — Proposed Backend API Contract

## Status and boundaries

This is a future integration proposal, not an implemented API. CampusCart remains an offline-capable frontend demonstration and does not send requests to this contract. The approved 12-entity ERD and current requirements are authoritative. Routes and JSON shapes below are proposals; unknown enum members and unresolved business rules remain unspecified.

The future API base URL is intended to be supplied through `NUXT_PUBLIC_API_BASE_URL`. It is empty by default. Setting that value alone does not activate a client or make network requests; mock mode remains the only implemented mode.

## Shared response and error shapes

Successful HTTP implementations may use:

```json
{
  "data": {},
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 12,
      "totalItems": 5000,
      "totalPages": 417
    }
  }
}
```

`meta` and `pagination` are optional. `app/types/api.ts` defines the proposed TypeScript response contracts. Current mock services continue returning their existing raw domain values; they are not wrapped in these envelopes.

Failures may use:

```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Review the highlighted fields.",
    "fields": [
      { "field": "email", "message": "Enter a valid email address." }
    ]
  }
}
```

Expected HTTP mappings: `400` malformed request, `401` missing/invalid authentication, `403` insufficient role, `404` resource absent or not owned by the caller, `409` duplicate/conflicting change, `422` validation failure, `429` rate limit, and `500` unexpected server failure. A frontend adapter should also distinguish network unavailable, timeout, and invalid response structure. Preserve current user-facing validation messages when mapping field errors.

## Authentication and account

| Method and route | Purpose | Request | Response | Role | Expected errors |
|---|---|---|---|---|---|
| `POST /auth/login` | Sign in | `{ email, password }` | `{ data: { user } }` | Public | `400`, `401`, `422`, `429`, `500` |
| `POST /auth/register` | Register a customer | `{ first_name, last_name, email, password }` | `{ data: { user } }` | Public | `400`, `409` duplicate email, `422`, `500` |
| `POST /auth/logout` | End the server-authenticated session | Empty body | `{ data: { success: true } }` | Authenticated | `401`, `500` |
| `GET /auth/me` | Retrieve the current user | None | `{ data: { user } }` | Authenticated | `401`, `500` |
| `GET /account/profile` | Read current customer's profile | None | `{ data: { user } }` | Customer | `401`, `403`, `404`, `500` |
| `PATCH /account/profile` | Update supported profile fields | `{ first_name, last_name, email }` | `{ data: { user } }` | Customer | `401`, `403`, `409`, `422`, `500` |
| `GET /account/addresses` | List the signed-in customer's addresses | Optional pagination | `{ data: Address[] }` | Customer | `401`, `403`, `500` |
| `POST /account/addresses` | Create an address | Address fields excluding IDs and timestamps | `{ data: Address }` | Customer | `401`, `403`, `422`, `500` |
| `PATCH /account/addresses/{addressId}` | Edit an owned address | Supported address fields | `{ data: Address }` | Customer | `401`, `403`, `404`, `422`, `500` |
| `DELETE /account/addresses/{addressId}` | Delete an owned address | None | `{ data: { success: true } }` | Customer | `401`, `403`, `404`, `500` |
| `PUT /account/addresses/{addressId}/default` | Set an owned address as default | None | `{ data: Address }` | Customer | `401`, `403`, `404`, `409`, `500` |

`User` and `Address` field shapes must match the ERD. Public registration must never return credential material. Cookie/session mechanism, CSRF controls, password policy, and whether multiple defaults can exist require backend/security review rather than assumptions in this frontend contract.

## Catalog and categories

| Method and route | Purpose | Request | Response | Role | Expected errors |
|---|---|---|---|---|---|
| `GET /products` | Browse products | Query: `search`, `category_id`, `sort`, `page`, `page_size` | Paginated `{ data: Product[] }` | Public | `400`, `422`, `500` |
| `GET /products/{productId}` | Product detail | None | `{ data: Product }` | Public | `404`, `500` |
| `GET /categories` | List browseable categories | Optional supported status/query filters | `{ data: Category[] }` | Public | `400`, `500` |

Search should cover the currently supported product fields. Search case sensitivity, collation, sort key semantics, maximum page size, category visibility rules, and status filtering must be agreed before implementation. Do not send all 5,000 rows as a requirement for a remote API; retain pagination metadata and current 12-item customer page size unless separately approved.

## Cart

| Method and route | Purpose | Request | Response | Role | Expected errors |
|---|---|---|---|---|---|
| `GET /cart` | Retrieve the current customer's cart | None | `{ data: { cart, items } }` | Customer | `401`, `403`, `500` |
| `POST /cart/items` | Add an item or apply the approved existing merge behavior | `{ product_id, quantity }` | `{ data: { cart, items } }` | Customer | `401`, `403`, `404`, `409` stock conflict, `422`, `500` |
| `PATCH /cart/items/{cartItemId}` | Change quantity | `{ quantity }` | `{ data: { cart, items } }` | Customer | `401`, `403`, `404`, `409`, `422`, `500` |
| `DELETE /cart/items/{cartItemId}` | Remove an item | None | `{ data: { cart, items } }` | Customer | `401`, `403`, `404`, `500` |
| `DELETE /cart/items` | Clear the cart | None | `{ data: { cart, items: [] } }` | Customer | `401`, `403`, `500` |

Whether a cart can be used by a guest, how a guest cart is associated after login, and whether an existing line is merged or rejected are unresolved. Do not infer guest ownership from mock customer IDs.

## Checkout and orders

| Method and route | Purpose | Request | Response | Role | Expected errors |
|---|---|---|---|---|---|
| `POST /checkout/validate` | Validate checkout input without placing an order | Address selection or supported address snapshot plus approved payment choice | `{ data: { valid, fields? } }` | Customer; guest role unresolved | `401`, `403`, `404`, `409` stock conflict, `422`, `500` |
| `POST /orders` | Place an order once, transactionally | `{ address, payment_method }` and an idempotency key in a header | `{ data: { order, items, address } }` | Customer; guest role unresolved | `401`, `403`, `404`, `409`, `422`, `500` |
| `GET /orders` | List the current customer's orders | Optional `page`, `page_size`, supported status filter | Paginated `{ data: Order[] }` | Customer | `401`, `403`, `422`, `500` |
| `GET /orders/{orderId}` | Read an owned order and related records | None | `{ data: { order, items, address, payment } }` | Owner customer or administrator | `401`, `403`, `404`, `500` |
| `GET /orders/{orderId}/status-history` | Read status history for an order | None | `{ data: OrderStatusHistory[] }` | Owner customer or administrator | `401`, `403`, `404`, `500` |
| `GET /admin/orders` | List orders for management | Optional pagination, search, and supported status filter | Paginated `{ data: Order[] }` | Administrator | `401`, `403`, `422`, `500` |
| `PATCH /admin/orders/{orderId}/status` | Apply an existing supported order status action | `{ order_status, remarks? }` | `{ data: { order, history } }` | Administrator | `401`, `403`, `404`, `409`, `422`, `500` |

Checkout must atomically validate stock, create the order, order items, address snapshot, payment record, status history, and inventory movements as supported by the approved ERD. The exact transaction boundary and retry semantics must be implemented server-side. The frontend's duplicate-submit guard is not a substitute for an idempotency guarantee. Shipping, tax, discount, cancellation, and status-transition rules are not defined here.

## Payments

| Method and route | Purpose | Request | Response | Role | Expected errors |
|---|---|---|---|---|---|
| `GET /admin/payments` | List existing payment records | Optional pagination and supported status filter | Paginated `{ data: Payment[] }` | Administrator | `401`, `403`, `422`, `500` |
| `GET /admin/payments/{paymentId}` | Read a payment record | None | `{ data: Payment }` | Administrator | `401`, `403`, `404`, `500` |
| `PATCH /admin/payments/{paymentId}/status` | Update only a status action allowed by the approved admin workflow | `{ payment_status }` | `{ data: Payment }` | Administrator | `401`, `403`, `404`, `409`, `422`, `500` |

These are records for the academic simulation unless the project scope is formally changed. No gateway, charge, settlement, refund, webhook, or real payment endpoint is proposed. Permitted payment status values and transitions must come from the approved ERD and requirements; do not infer them from current UI options.

## Inventory

| Method and route | Purpose | Request | Response | Role | Expected errors |
|---|---|---|---|---|---|
| `GET /admin/inventory` | Browse product stock | Optional search, category, stock filter, and pagination | Paginated `{ data: Product[] }` | Administrator | `401`, `403`, `422`, `500` |
| `GET /admin/inventory/movements` | List movement records | Optional product/order filters and pagination | Paginated `{ data: InventoryMovement[] }` | Administrator | `401`, `403`, `404`, `422`, `500` |
| `POST /admin/inventory/adjustments` | Apply an approved manual stock adjustment | Product ID and quantity change; remaining fields only after ERD decisions | `{ data: { product, movement } }` | Administrator | `401`, `403`, `404`, `409`, `422`, `500` |
| `GET /admin/inventory/alerts` | List products matching an approved alert rule | Optional pagination | Paginated `{ data: Product[] }` | Administrator | `401`, `403`, `422`, `500` |

The target of `inventory_movements.order_id`, its nullability, manual movement type values, and the formal low-stock threshold remain unresolved. The product status/stock relationship is also unresolved. Do not ship an adjustment contract that assumes answers to these questions.

## Administration and reporting

| Method and route | Purpose | Request | Response | Role | Expected errors |
|---|---|---|---|---|---|
| `POST /admin/products` | Create a product | Supported `Product` fields excluding server-owned IDs/timestamps | `{ data: Product }` | Administrator | `401`, `403`, `409` duplicate SKU, `422`, `500` |
| `PATCH /admin/products/{productId}` | Edit an existing product | Supported mutable `Product` fields | `{ data: Product }` | Administrator | `401`, `403`, `404`, `409`, `422`, `500` |
| `GET /admin/categories` | List categories for management | Optional pagination | Paginated `{ data: Category[] }` | Administrator | `401`, `403`, `422`, `500` |
| `POST /admin/categories` | Create a category | Supported `Category` fields excluding server-owned IDs/timestamps | `{ data: Category }` | Administrator | `401`, `403`, `409`, `422`, `500` |
| `PATCH /admin/categories/{categoryId}` | Edit an existing category | Supported mutable `Category` fields | `{ data: Category }` | Administrator | `401`, `403`, `404`, `409`, `422`, `500` |
| `GET /admin/customers` | Search and list customer accounts | Optional `search`, `page`, `page_size` | Paginated `{ data: User[] }` | Administrator | `401`, `403`, `422`, `500` |
| `GET /admin/customers/{userId}` | Read customer information and permitted order summary | None | `{ data: { user, orders } }` | Administrator | `401`, `403`, `404`, `500` |
| `GET /admin/dashboard` | Read approved summary metrics | Optional reporting range only if defined | `{ data: object }` | Administrator | `401`, `403`, `422`, `500` |
| `GET /admin/reports` | Read currently implemented report data | Optional filters only after definition | `{ data: object }` | Administrator | `401`, `403`, `422`, `500` |

No product or category deletion endpoint is included because the current administrator workflow does not provide deletion. If that workflow changes, confirm relationship and retention rules first. Dashboard and report calculations must be defined and authorized on the backend; demo figures are not actual business records.

## Authentication, authorization, and error handling

- The existing Nuxt middleware and Pinia auth state are demonstrations only. A real backend must enforce authentication, ownership, and administrator authorization for every protected route and record.
- Do not place real passwords, access tokens, or refresh tokens in local storage. Authentication mechanism, cookie attributes, CSRF protection, session expiry, and logout invalidation require a security design before integration.
- Map structured `error.fields` to existing form-level errors; preserve readable messages and provide safe fallback messaging for unknown server failures.
- Treat timeouts, offline requests, malformed JSON, and invalid response shapes as explicit failures. Do not silently return success-shaped data.
- Retry only safe/idempotent operations automatically. For checkout, use a backend-supported idempotency key and preserve the original outcome on retries.
- The frontend must never infer that a request completed a real payment merely from an HTTP success response.

## Unresolved project decisions

Obtain instructor/project-owner approval before encoding: inventory movement FK target and nullability; manual inventory movement enum values; product status versus stock behavior; low-stock threshold; guest checkout ownership; payment methods/statuses and transitions; order status transitions; shipping, tax, discount, cancellation, and retry rules. The existing ERD remains authoritative and is not modified by this proposal.
