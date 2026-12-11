# CampusCart --- Project Brief

## 1. Project Overview

**Project name:** CampusCart\
**Project context:** ITE 18 academic project\
**Project type:** Frontend-only, single-store campus e-commerce
application\
**Brand slogan:** *Your Campus. Your Essentials. One Cart.*

CampusCart is a web-based shopping experience intended to help members
of a campus community browse products, manage a shopping cart, and
complete a simulated checkout. It also provides an administrator
interface for managing the product catalog, categories, inventory
information, orders, and basic payment records.

The project is an academic frontend implementation. It is not a
production commerce platform and must not process real financial
transactions.

## 2. Project Goals

-   Provide a clean, professional, and easy-to-navigate campus shopping
    experience.
-   Demonstrate a complete customer shopping journey using frontend
    state and mock data.
-   Provide an administrator interface for the system's defined
    management functions.
-   Demonstrate reusable, component-based development.
-   Apply responsive design, accessibility, and consistent UI/UX
    principles.
-   Keep the implementation aligned with the approved ERD, requirements,
    and technology stack.

## 3. Scope

### 3.1 Customer-facing functionality

-   Homepage and featured content.
-   Product catalog and product details.
-   Product search, filtering, and sorting.
-   Shopping cart and quantity management.
-   Simulated checkout.
-   Demonstration login and registration interfaces.
-   Customer profile.
-   Saved address management.
-   Order history and order details.
-   Order confirmation.

### 3.2 Administrator functionality

-   Administrator dashboard using mock data.
-   Product management.
-   Category management.
-   Inventory quantity and availability display.
-   Order management.
-   Basic payment-record management.

### 3.3 Shared functionality

-   Responsive navigation and layouts.
-   Reusable form controls and buttons.
-   Form validation and helpful error messages.
-   Loading, empty, success, and error states.
-   Confirmation dialogs and notifications.
-   Accessible interactions and keyboard support.

## 4. Out of Scope

The following are explicitly excluded:

-   A production backend or backend framework.
-   PostgreSQL, MySQL, or other live database integration.
-   Real authentication servers or identity providers.
-   Real payment gateways or financial transactions.
-   Payment gateway webhooks, settlements, refunds, or provider
    integrations.
-   Production inventory processing.
-   External production API integrations.
-   Multi-vendor or multi-seller marketplace functionality.
-   Business entities or modules not present in the approved ERD and
    requirements.

Authentication, checkout, orders, and payment records are demonstrations
implemented with frontend state and mock data. The interface must not
imply that a real payment was processed.

## 5. Users and Roles

### Customer

A customer can browse products, manage a cart, use the simulated
checkout, maintain profile/address information, and view demonstration
order records.

### Administrator

An administrator can use the administration interface to manage the
catalog, categories, inventory display, orders, and basic payment
records within the frontend simulation.

Role behavior must follow the approved requirements. Do not introduce
additional roles without approval.

## 6. Approved Technology Stack

-   **Framework:** Nuxt 4
-   **UI framework:** Vue 3
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS 4 using the existing Vite integration
-   **State management:** Pinia with the existing Nuxt integration
-   **Icons:** `@lucide/vue`
-   **Data:** Local mock data and simulated API operations

Use the dependencies already installed in the project. Do not replace
the stack or add packages without a clear technical need.

## 7. Brand and Design Direction

**Direction:** Modern Institutional Commerce --- Emerald Minimal.

The interface should be professional, clean, distinctive, approachable,
and practical rather than playful.

**Slogan:** Your Campus. Your Essentials. One Cart.

**Brand identity:** An independently designed shopping-inspired icon
paired with the CampusCart wordmark. Do not recreate, modify, or
incorporate the official CSU seal into the CampusCart logo. Do not imply
official university ownership, endorsement, or operation.

### Approved CSU-inspired palette

-   Emerald: `#003300`
-   Green: `#009900`
-   Gold: `#F9DC07`
-   Orange: `#FF9900`
-   White: `#FFFFFF`
-   Gray: `#4D4D4D`

Use neutral interface colors for surfaces, borders, and readable text.
Use dark emerald for primary actions where bright brand colors would not
provide sufficient text contrast.

### Approved visual decisions

-   Light-first interface.
-   Dark emerald customer navigation and administrator navigation
    foundation.
-   White content areas and restrained gold accents.
-   Manrope typography.
-   Hybrid navigation: customer top navigation and administrator
    sidebar.
-   Hybrid product presentation: practical product cards with selected
    editorial promotional sections.
-   Smooth, subtle motion with reduced-motion support.
-   Natural scrolling; hide scrollbars only where appropriate without
    disabling scrolling.

## 8. Project Success Criteria

The project is considered complete when:

-   Required customer and administrator pages are implemented.
-   Interactive controls perform their advertised frontend behavior.
-   The UI follows the approved design system.
-   Data structures and flows remain consistent with the approved ERD.
-   The application is responsive across supported screen sizes.
-   Accessibility fundamentals are implemented.
-   No known broken routes or major runtime errors remain.
-   TypeScript checks and ESLint pass.
-   The production build succeeds.
-   Simulated operations are clearly identified as simulations.

## 9. Source-of-Truth Order

When requirements appear to conflict, follow this order:

1.  Approved ERD and explicit project scope decisions.
2.  This project brief and approved requirements.
3.  Approved architecture and implementation plan.
4.  Approved design system and component specifications.
5.  Existing implementation, where it does not conflict with the above.

Do not invent missing business rules. Flag ambiguities for review before
implementing them.

## 10. Approved ERD Reference

The uploaded `docs/campuscart_ERD.png` is the authoritative database
design. It contains 12 entities:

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

In mock data and frontend state, use exact ERD field names and visible
data types. `order_addresses` represents an order-specific address
snapshot. `inventory_movements.created_by` and
`order_status_history.changed_by` are separate fields and must not be
collapsed into one name.

Do not infer enum values, nullability, defaults, constraints, or
relationships that are not visible in the ERD.
