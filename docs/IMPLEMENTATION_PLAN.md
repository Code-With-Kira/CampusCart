# CampusCart --- Implementation Plan

## 1. Purpose

This plan organizes the approved CampusCart frontend work into
controlled, verifiable implementation phases.

The implementation must follow: - The approved ERD. -
`PROJECT_BRIEF.md`. - `REQUIREMENTS.md`. - `DESIGN_SYSTEM.md`. -
`ARCHITECTURE.md`. - The existing project configuration and installed
technology stack.

The uploaded `docs/campuscart_ERD.png` is the authoritative database
reference. The implementation scope contains 12 entities:
`users`, `addresses`, `categories`, `products`, `carts`, `cart_items`,
`orders`, `order_items`, `payments`, `order_addresses`,
`inventory_movements`, and `order_status_history`.

The project remains a frontend-only academic demonstration.

## 2. Implementation Rules

Before modifying files:

1.  Inspect the complete repository structure.
2.  Read all project documentation.
3.  Inspect the current Nuxt configuration and package scripts.
4.  Review existing pages, components, stores, types, mock data, and
    styles.
5.  Identify existing work that can be reused.
6.  Report conflicts, missing requirements, and risks.
7.  Present the first implementation plan.

Do not delete or replace existing files without establishing why they
are unnecessary. Do not add dependencies without a clear technical
reason.

Do not initialize Git, create branches, commit, push, or connect GitHub
unless separately requested.

## 3. Phase A --- Foundation and Design Tokens

### Objectives

-   Establish centralized design tokens.
-   Configure global typography and base styles.
-   Establish consistent page backgrounds, surfaces, borders, and focus
    styles.
-   Confirm Tailwind CSS 4 integration.
-   Preserve existing Nuxt and Pinia configuration.

### Expected outputs

-   Centralized brand and neutral color tokens.
-   Manrope typography setup.
-   Spacing, radius, shadow, and motion conventions.
-   Responsive foundation.
-   Accessible global defaults.

### Verification

-   Nuxt preparation succeeds.
-   TypeScript check passes.
-   ESLint passes.
-   Production build succeeds.
-   No existing working configuration is accidentally removed.

## 4. Phase B --- Shared Component Library

### Objectives

Implement reusable components such as: - Buttons. - Inputs and selection
controls. - Cards and badges. - Dropdowns. - Modals and confirmation
dialogs. - Toast notifications. - Skeleton/loading states. - Empty and
error states. - Search and pagination controls.

### Verification

-   Props and events are typed.
-   Components support required states.
-   Keyboard and focus behavior works.
-   Components do not contain duplicated application business logic.
-   Type check, lint, and build pass.

## 5. Phase C --- Application Layouts and Navigation

### Objectives

-   Customer top navigation.
-   Administrator sidebar and topbar.
-   Responsive mobile navigation.
-   Page headers and breadcrumbs where appropriate.
-   Shared footer and layout composition.

### Verification

-   Every navigation destination exists.
-   No dead links.
-   Active navigation state is correct.
-   Layouts work at mobile, tablet, and desktop widths.
-   Keyboard navigation works.

## 6. Phase D --- Customer Shopping Experience

### Objectives

-   Homepage.
-   Category browsing.
-   Product catalog.
-   Product search, filtering, and sorting.
-   Product details.
-   Product availability display.
-   Cart and quantity management.

### Verification

-   Product records come from centralized mock data.
-   Search and filters operate on available fields.
-   Cart totals are consistent.
-   Quantity limits are respected.
-   Unavailable products are handled correctly.
-   Empty and loading states work.

## 7. Phase E --- Customer Account and Orders

### Objectives

-   Demonstration login and registration.
-   Customer profile.
-   Saved addresses.
-   Order history.
-   Order details.
-   Order confirmation.

### Verification

-   Form validation is consistent.
-   Demo authentication is not represented as production security.
-   Address interactions follow the approved ERD.
-   Order records and order items are consistent.
-   Order status values follow the approved requirements.

## 8. Phase F --- Simulated Checkout

### Objectives

-   Checkout progress and review.
-   Address selection or entry.
-   Approved simulated payment selection.
-   Order summary.
-   Simulated order submission.
-   Confirmation state.

### Verification

-   Required information is validated.
-   Duplicate submissions are prevented.
-   Cart and order totals match.
-   Order, order-item, and payment mock records follow the ERD.
-   The UI clearly states that checkout and payment are simulated.
-   No real payment service or financial transaction is invoked.

This phase may be implemented alongside or after the relevant customer
account work, depending on the existing application structure.

## 9. Phase G --- Administrator Interface

### Objectives

-   Dashboard using mock data.
-   Product management.
-   Category management.
-   Inventory quantity and availability display.
-   Order management.
-   Basic payment-record management.

### Verification

-   All forms validate input.
-   Changes update the centralized mock state/data source.
-   Customer-facing views reflect applicable updates.
-   Order actions follow approved status rules.
-   Payment records remain basic simulated/manual records.
-   Dashboard metrics are derived from mock data.

## 10. Phase H --- Interaction, Accessibility, and Responsive Refinement

### Objectives

-   Consistent hover, focus, active, loading, and disabled states.
-   Keyboard-accessible controls.
-   Accessible labels and validation.
-   WCAG 2.2 AA contrast target.
-   Reduced-motion support.
-   Smooth, natural scrolling.
-   Scrollbar hiding only where appropriate.
-   Responsive review of every implemented page.

### Verification

-   Keyboard-only navigation review.
-   Focus visibility review.
-   Contrast review.
-   Reduced-motion review.
-   Mobile and tablet layout review.
-   No horizontal overflow at supported widths.
-   Touch controls remain usable.

## 11. Phase I --- Quality Assurance and Final Review

### Objectives

-   Review all routes.
-   Review all visible controls.
-   Review data consistency.
-   Review runtime errors and warnings.
-   Review responsive behavior.
-   Review accessibility.
-   Review visual consistency against the approved design system.

### Required checks

Run the actual project scripts where available: - Nuxt
preparation/postinstall if required. - TypeScript type check. -
ESLint. - Production build.

Also manually verify: - Homepage navigation. - Product search and
filters. - Product details. - Add/remove/update cart items. - Cart
calculations. - Simulated checkout. - Order confirmation and history. -
Profile and saved-address interactions. - Administrator product/category
management. - Inventory display. - Order management. - Payment-record
display.

Do not report tests as passed unless they were run.

## 12. Phase Completion Reports

At the end of each phase, report:

1.  Phase name and status.
2.  What was implemented.
3.  Files created.
4.  Files modified.
5.  Dependencies changed, if any, and why.
6.  Commands/checks executed.
7.  Actual check results.
8.  Known warnings or unresolved issues.
9.  Scope or ERD concerns.
10. Recommended next phase.

Do not hide failed checks or unresolved critical defects.

## 13. Change Control

The following require review before implementation: - Any change to the
approved ERD. - New business entities or relationships. - New user
roles. - New business modules. - A different technology stack. - Real
backend or database integration. - Real authentication or payment
integration. - New external dependencies that materially change the
project.

Visual refinements are allowed when they remain consistent with the
approved design system and do not change business scope.

## 14. Definition of Done

CampusCart is ready for academic demonstration when:

-   Approved customer and administrator requirements are implemented.
-   The UI consistently follows the approved brand and design system.
-   The application uses the approved technology stack.
-   Data and simulated operations follow the approved ERD.
-   All visible controls have meaningful behavior.
-   Responsive layouts work.
-   Accessibility fundamentals are verified.
-   There are no known broken routes or major runtime errors.
-   TypeScript checks pass.
-   ESLint passes.
-   Production build succeeds.
-   Simulated operations are clearly identified.
-   Remaining limitations are documented honestly.

## 15. First Action

Start with repository inspection and documentation review only.

Present: - Current project structure. - Existing implementation
status. - Documentation/ERD alignment findings. - Missing or conflicting
items. - Proposed Phase A file changes. - Verification commands.

After reporting the assessment, proceed with Phase A. Do not attempt to
implement the entire application in one uncontrolled operation.
