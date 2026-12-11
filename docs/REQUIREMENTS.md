# CampusCart --- Requirements Specification

## 1. Purpose

This document defines the functional and non-functional requirements for
CampusCart. It describes the intended frontend behavior and boundaries
of the academic project.

The approved ERD and instructor-approved project scope remain
authoritative. Where an exact field, relationship, status value, or
business rule is not documented here, consult the approved ERD or ask
for clarification rather than inventing it.

## 2. System Boundary

CampusCart is a frontend-only, single-store e-commerce demonstration
built with Nuxt 4.

The application uses local mock data, frontend state, and simulated API
operations. It does not connect to a production database, authentication
provider, payment provider, or external production service.

All customer and administrator actions are demonstrations.

## 3. User Roles

### 3.1 Customer

The customer-facing interface must support product discovery, cart
management, simulated checkout, profile/address interfaces, and order
viewing.

### 3.2 Administrator

The administrator-facing interface must support the defined catalog,
category, inventory-display, order, and basic payment-record management
interfaces.

The exact permissions and route access rules must follow the approved
project requirements. Do not add roles or permissions not specified in
the project scope.

## 4. Functional Requirements

### 4.1 Homepage

-   **FR-HOME-01:** Display the CampusCart brand and primary navigation.
-   **FR-HOME-02:** Present a clear introduction to the shopping
    platform.
-   **FR-HOME-03:** Display relevant product categories.
-   **FR-HOME-04:** Display featured or selected products using mock
    data.
-   **FR-HOME-05:** Provide navigation to the product catalog.
-   **FR-HOME-06:** Adapt the layout for mobile, tablet, and desktop
    screens.

### 4.2 Product Catalog and Discovery

-   **FR-PROD-01:** Display products from the centralized mock-data
    source.
-   **FR-PROD-02:** Allow a customer to open a product detail view.
-   **FR-PROD-03:** Provide product search.
-   **FR-PROD-04:** Provide filtering and sorting supported by the
    approved requirements and available mock-data fields.
-   **FR-PROD-05:** Display product price in Philippine Peso (₱).
-   **FR-PROD-06:** Display product availability using the approved
    product status and stock information.
-   **FR-PROD-07:** Display a useful empty state when no products match
    the current search or filters.
-   **FR-PROD-08:** Do not display invented product attributes as if
    they were stored in the ERD.

### 4.3 Shopping Cart

-   **FR-CART-01:** Allow a customer to add an available product to the
    cart.
-   **FR-CART-02:** Display cart items and their relevant product
    information.
-   **FR-CART-03:** Allow item quantity to be changed within valid
    limits.
-   **FR-CART-04:** Allow an item to be removed from the cart.
-   **FR-CART-05:** Calculate line totals, subtotal, and displayed total
    consistently.
-   **FR-CART-06:** Display an empty-cart state with a link back to
    shopping.
-   **FR-CART-07:** Keep cart state consistent across the customer
    interface using Pinia.
-   **FR-CART-08:** Use local persistence only where appropriate and
    avoid storing sensitive credentials.

### 4.4 Simulated Checkout

-   **FR-CHECKOUT-01:** Present a review of cart items before
    submission.
-   **FR-CHECKOUT-02:** Allow the customer to select or enter address
    information supported by the approved address model.
-   **FR-CHECKOUT-03:** Present only payment choices allowed by the
    approved project scope.
-   **FR-CHECKOUT-04:** Clearly label payment and checkout as simulated.
-   **FR-CHECKOUT-05:** Validate required checkout information before
    proceeding.
-   **FR-CHECKOUT-06:** Prevent accidental duplicate submissions.
-   **FR-CHECKOUT-07:** On successful simulation, create a consistent
    mock order and associated order-item/payment records as permitted by
    the approved ERD.
-   **FR-CHECKOUT-08:** Show an order confirmation view.
-   **FR-CHECKOUT-09:** Never call a real payment gateway or process
    real money.

### 4.5 Demonstration Authentication and Account

-   **FR-AUTH-01:** Provide login and registration interfaces.
-   **FR-AUTH-02:** Validate form input and display understandable
    feedback.
-   **FR-AUTH-03:** Use a clearly documented frontend demonstration
    flow.
-   **FR-AUTH-04:** Do not claim to provide production-grade
    authentication or security.
-   **FR-ACCOUNT-01:** Display customer profile information supported by
    the approved user model.
-   **FR-ACCOUNT-02:** Allow supported profile fields to be edited in
    frontend state.
-   **FR-ACCOUNT-03:** Provide saved-address listing and supported
    add/edit/delete interactions.
-   **FR-ACCOUNT-04:** Do not introduce profile or address fields that
    conflict with the ERD.

### 4.6 Orders

-   **FR-ORDER-01:** Display the customer's mock order history.
-   **FR-ORDER-02:** Display order details and associated order items.
-   **FR-ORDER-03:** Display order status using the status values
    defined by the approved requirements.
-   **FR-ORDER-04:** Keep order totals consistent with the associated
    order items and approved calculation rules.
-   **FR-ORDER-05:** Allow administrators to view and manage only the
    order states/actions defined by the project requirements.
-   **FR-ORDER-06:** Clearly identify generated orders as demonstration
    data.

### 4.7 Administrator Dashboard

-   **FR-ADMIN-01:** Provide a dedicated administrator layout and
    navigation.
-   **FR-ADMIN-02:** Display dashboard summaries calculated from mock
    data.
-   **FR-ADMIN-03:** Provide useful empty states when data is
    unavailable.
-   **FR-ADMIN-04:** Do not present simulated figures as actual business
    transactions.

### 4.8 Product and Category Management

-   **FR-MGMT-01:** Display product records in an administrator-friendly
    view.
-   **FR-MGMT-02:** Provide product create, view, edit, and permitted
    status-management interfaces.
-   **FR-MGMT-03:** Display category records.
-   **FR-MGMT-04:** Provide category create, view, and edit interfaces
    as supported by the approved scope.
-   **FR-MGMT-05:** Validate required fields based on the approved ERD
    and requirements.
-   **FR-MGMT-06:** Keep product/category mock data consistent across
    customer and administrator views.

### 4.9 Inventory Display

-   **FR-INV-01:** Display stock quantity and availability using
    approved product data.
-   **FR-INV-02:** Provide inventory indicators based on documented
    thresholds only.
-   **FR-INV-03:** Do not introduce a separate inventory business entity
    unless it exists in the approved ERD.
-   **FR-INV-04:** Do not describe frontend stock updates as production
    inventory processing.

### 4.10 Payment Records

-   **FR-PAY-01:** Display basic payment records associated with orders.
-   **FR-PAY-02:** Display payment information and statuses supported by
    the approved ERD.
-   **FR-PAY-03:** Clearly identify all payment operations as
    simulated/manual demonstration records.
-   **FR-PAY-04:** Do not implement gateways, provider APIs, webhooks,
    settlements, refunds, or real financial processing.

## 5. Approved ERD Alignment

The uploaded `docs/campuscart_ERD.png` is the authoritative database
reference for CampusCart. The ERD contains these 12 entities:

1. `users`
2. `addresses`
3. `categories`
4. `products`
5. `carts`
6. `cart_items`
7. `orders`
8. `order_items`
9. `payments`
10. `order_addresses`
11. `inventory_movements`
12. `order_status_history`

### Approved entity fields

Implement only fields and relationships visibly documented by the ERD.
Do not infer enum members, nullability, defaults, constraints, or
relationships that are not supported by the diagram.

#### `users`

- `user_id` `INT` primary key
- `first_name` `VARCHAR(100)`
- `last_name` `VARCHAR(100)`
- `email` `VARCHAR(255)`
- `password_hash` `VARCHAR(255)`
- `role` `ENUM`
- `account_status` `ENUM`
- `created_at` `DATETIME`
- `updated_at` `DATETIME`

#### `addresses`

- `address_id` `INT` primary key
- `user_id` `INT` foreign key
- `address_label` `VARCHAR(50)`
- `recipient_name` `VARCHAR(200)`
- `phone_number` `VARCHAR(30)`
- `barangay` `VARCHAR(150)`
- `city` `VARCHAR(150)`
- `is_default` `BOOLEAN`
- `created_at` `DATETIME`

#### `categories`

- `category_id` `INT` primary key
- `category_name` `VARCHAR(150)`
- `description` `TEXT`
- `status` `ENUM`
- `created_at` `DATETIME`
- `updated_at` `DATETIME`

#### `products`

- `product_id` `INT` primary key
- `category_id` `INT` foreign key
- `sku` `VARCHAR(100)`
- `product_name` `VARCHAR(200)`
- `description` `TEXT`
- `price` `DECIMAL(12,2)`
- `stock_quantity` `INT`
- `status` `ENUM`
- `created_at` `DATETIME`
- `updated_at` `DATETIME`

#### `carts`

- `cart_id` `INT` primary key
- `user_id` `INT` foreign key
- `created_at` `DATETIME`
- `updated_at` `DATETIME`

#### `cart_items`

- `cart_item_id` `INT` primary key
- `cart_id` `INT` foreign key
- `product_id` `INT` foreign key
- `quantity` `INT`
- `created_at` `DATETIME`
- `updated_at` `DATETIME`

#### `orders`

- `order_id` `INT` primary key
- `user_id` `INT` foreign key
- `order_number` `VARCHAR(50)`
- `subtotal` `DECIMAL(12,2)`
- `shipping_fee` `DECIMAL(12,2)`
- `total_amount` `DECIMAL(12,2)`
- `order_status` `ENUM`
- `placed_at` `DATETIME`
- `created_at` `DATETIME`
- `updated_at` `DATETIME`

#### `order_items`

- `order_item_id` `INT` primary key
- `order_id` `INT` foreign key
- `product_id` `INT` foreign key
- `product_name` `VARCHAR(200)`
- `quantity` `INT`
- `unit_price` `DECIMAL(12,2)`
- `subtotal` `DECIMAL(12,2)`

#### `payments`

- `payment_id` `INT` primary key
- `order_id` `INT` foreign key
- `payment_method` `ENUM`
- `payment_status` `ENUM`
- `amount` `DECIMAL(12,2)`
- `payment_reference` `VARCHAR(150)`
- `paid_at` `DATETIME`
- `created_at` `DATETIME`

#### `order_addresses`

- `order_address_id` `INT` primary key
- `order_id` `INT` foreign key
- `recipient_name` `VARCHAR(200)`
- `phone_number` `VARCHAR(30)`
- `barangay` `VARCHAR(150)`
- `city` `VARCHAR(150)`

`order_addresses` is an order-specific address snapshot. It must not be
treated as a duplicate saved-address record.

#### `inventory_movements`

- `movement_id` `INT` primary key
- `product_id` `INT` foreign key
- `order_id` `INT` foreign key
- `created_by` `INT` foreign key
- `movement_type` `ENUM`
- `quantity_change` `INT`
- `notes` `VARCHAR(255)`
- `created_at` `DATETIME`

#### `order_status_history`

- `status_history_id` `INT` primary key
- `order_id` `INT` foreign key
- `changed_by` `INT` foreign key
- `status` `ENUM`
- `remarks` `VARCHAR(255)`
- `created_at` `DATETIME`

The `inventory_movements.created_by` and
`order_status_history.changed_by` fields are distinct and must preserve
their exact names.

UI components are not database entities. Do not create new entities
simply because a page or component needs a name.

## 6. Non-Functional Requirements

### 6.1 Usability

-   **NFR-USE-01:** Navigation must be predictable and consistent.
-   **NFR-USE-02:** Important actions must be visually distinguishable.
-   **NFR-USE-03:** Forms must have clear labels and validation
    feedback.
-   **NFR-USE-04:** Empty, loading, error, and success states must be
    designed.
-   **NFR-USE-05:** Avoid unnecessary visual clutter and decorative
    interactions.

### 6.2 Responsive Design

-   **NFR-RESP-01:** Support mobile, tablet, desktop, and large desktop
    layouts.
-   **NFR-RESP-02:** Prevent horizontal overflow at supported viewport
    sizes.
-   **NFR-RESP-03:** Keep navigation and controls usable on touch
    devices.
-   **NFR-RESP-04:** Adapt product grids and data tables to available
    width.

### 6.3 Accessibility

-   **NFR-A11Y-01:** Target WCAG 2.2 AA.
-   **NFR-A11Y-02:** Support keyboard navigation for interactive
    controls.
-   **NFR-A11Y-03:** Provide visible focus indicators.
-   **NFR-A11Y-04:** Provide accessible names and labels.
-   **NFR-A11Y-05:** Do not rely on color alone to communicate meaning.
-   **NFR-A11Y-06:** Respect `prefers-reduced-motion`.
-   **NFR-A11Y-07:** Maintain adequate text and interface contrast.

### 6.4 Maintainability

-   **NFR-MAINT-01:** Use reusable Vue components.
-   **NFR-MAINT-02:** Use TypeScript types for application data and
    component contracts.
-   **NFR-MAINT-03:** Keep mock data separate from UI components.
-   **NFR-MAINT-04:** Use Pinia for appropriate shared state.
-   **NFR-MAINT-05:** Avoid duplicated business calculations.
-   **NFR-MAINT-06:** Follow Nuxt 4 conventions and the existing project
    configuration.

### 6.5 Quality

-   **NFR-QUAL-01:** TypeScript checks must pass.
-   **NFR-QUAL-02:** ESLint must pass.
-   **NFR-QUAL-03:** Production build must succeed.
-   **NFR-QUAL-04:** No known broken internal routes may remain.
-   **NFR-QUAL-05:** No major uncaught runtime errors may remain.
-   **NFR-QUAL-06:** Interactive controls must perform their stated
    actions.

## 7. Currency and Data Rules

-   Display currency in Philippine Peso (₱).
-   Centralize currency formatting.
-   Use consistent numeric calculations for cart and order totals.
-   Keep mock records in centralized data modules.
-   Use stable IDs for mock records.
-   Avoid duplicating records across components.
-   Follow exact ERD fields and relationships.
-   Do not invent business rules for taxes, shipping fees, discounts, or
    order statuses. Implement only those defined by the approved project
    requirements.

## 8. Acceptance Criteria

A feature is accepted when:

1.  It matches an approved requirement.
2.  It uses the approved data model.
3.  Its controls work as expected in the frontend simulation.
4.  It has appropriate loading, empty, error, and success feedback where
    relevant.
5.  It works at supported viewport sizes.
6.  It meets applicable accessibility requirements.
7.  It passes relevant checks and does not introduce regressions.
8.  It does not expand the approved project scope.
