# CampusCart — Backend Integration Handoff Checklist

This checklist is for a future, separately approved backend phase. CampusCart currently remains an offline frontend demonstration. The checklist does not authorize backend development, database changes, or API connectivity.

## Prerequisites and decisions

- [ ] Obtain explicit approval for backend scope, technology, hosting, and data ownership.
- [ ] Use the approved [12-entity ERD](./campuscart_ERD.png) without adding or changing entities, fields, keys, or relationships unless the project owner approves a revised ERD.
- [ ] Review the proposed [API contract](./API_CONTRACT.md) and [ERD mapping](./BACKEND_INTEGRATION_MAP.md) with the instructor/project owner.
- [ ] Resolve inventory movement `order_id` foreign-key target and nullability.
- [ ] Approve manual inventory movement types, product status/stock behavior, and the low-stock threshold.
- [ ] Decide whether guest checkout is supported and how guest carts acquire ownership.
- [ ] Approve payment methods/statuses/transitions, order status transitions, and any shipping/tax/discount/cancellation rules before encoding them.

## API and data contract

- [ ] Define versioned routes, request/response schemas, pagination limits, sort/filter semantics, and stable error codes.
- [ ] Use the common success/error shapes in `app/types/api.ts` or document an approved alternative.
- [ ] Return only approved ERD fields and deliberately defined view models.
- [ ] Map field validation errors to existing form components without losing readable feedback.
- [ ] Define behavior for network unavailable, timeout, unauthorized, forbidden, not found, validation failure, conflict, rate limit, server error, and invalid response structure.
- [ ] Add contract and integration tests for each implemented endpoint and role boundary.

## Authentication and authorization

- [ ] Select and review a production authentication/session design. Do not reuse the frontend demo credential registry as production auth.
- [ ] Enforce authentication on the server for every protected action.
- [ ] Enforce customer ownership and administrator permissions on the server; Nuxt middleware and Pinia flags are not security controls.
- [ ] Protect credential handling, session cookies/tokens, CSRF, brute-force/rate limits, logout invalidation, and account lifecycle.
- [ ] Never return password hashes or credential secrets to the frontend.
- [ ] Review privacy and minimum data exposure for customer-management endpoints.

## Validation and integrity

- [ ] Validate all input on the server; client-side validation is for user experience only.
- [ ] Reject invalid quantities, unavailable products, stale stock, invalid references, and unauthorized record IDs.
- [ ] Enforce unique identifiers/SKUs/email conflicts and foreign-key integrity according to the approved ERD.
- [ ] Use server-owned timestamps and IDs where the API contract defines them.
- [ ] Preserve order-address snapshots and distinct `created_by` / `changed_by` fields.
- [ ] Do not invent enum values or inferred defaults to fill undocumented fields.

## Inventory and checkout consistency

- [ ] Make checkout stock validation, order creation, order items, address snapshot, payment record, order status history, inventory movements, and stock deduction atomic where required.
- [ ] Define concurrency handling for two checkouts competing for the last stock.
- [ ] Implement server-side idempotency for checkout retries; frontend disabled buttons are insufficient.
- [ ] Return the same original checkout outcome when a client retries an idempotent request.
- [ ] Ensure admin stock adjustments and inventory movements commit consistently after the unresolved movement rules are approved.
- [ ] Test cross-view consistency after refresh using server responses rather than separate client-side copies.

## Payments

- [ ] Keep academic/simulated payment records separate from actual financial processing unless project scope changes explicitly.
- [ ] Do not implement provider credentials, payment gateways, webhooks, settlement, refund, or charge flows under the current scope.
- [ ] Restrict payment status updates to the approved administrator workflow and server-side transition rules.

## Configuration and deployment

- [ ] Configure `NUXT_PUBLIC_API_BASE_URL` only in an explicitly approved integration environment; never put secrets in public runtime config.
- [ ] Keep the current empty `.env.example` value and mock-only behavior until an API adapter is implemented and tested.
- [ ] Configure CORS with explicit trusted origins, required methods/headers, and credential policy; do not use a permissive wildcard with credentials.
- [ ] Keep TLS, secret storage, environment separation, logging, backups, and monitoring in backend/deployment ownership.
- [ ] Do not upload existing local mock or browser persistence records as part of a first connection.

## Mock-to-API migration sequence

1. Approve unresolved business and ERD decisions.
2. Implement and independently test backend persistence, authentication, authorization, validation, and transaction rules.
3. Verify the API contract and error shapes against integration tests.
4. Implement a typed HTTP adapter behind the existing service contracts; do not add implicit network fallback to mock data.
5. Keep mock mode explicit and default until the API adapter is approved for a target environment.
6. Migrate one domain at a time, beginning with read-only catalog/categories, then account/cart, and then transactional checkout/order/inventory only after backend consistency tests pass.
7. Remove or disable browser persistence for records owned by the backend only after replacement behavior, offline expectations, and any user-data transition are approved.
8. Run customer/admin regression, authorization, concurrency, idempotency, and error-path tests before enabling the integration.

## Responsibilities

**Frontend:** presentation, user input, accessible feedback, request coordination, typed service calls, optimistic behavior only when explicitly designed, and clear demonstration/integration mode labels.

**Backend:** persistent records, authoritative validation, authentication and authorization, ownership checks, concurrency and transaction guarantees, idempotency, audit/history rules, and secure error handling.

The current frontend route guards, mock services, and localStorage are not production security, server sessions, or database persistence.
