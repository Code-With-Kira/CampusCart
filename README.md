# CampusCart

CampusCart is a frontend-only academic e-commerce application for ITE 18 — Application Development and Emerging Technologies.

The project uses:

- Nuxt 4
- Vue 3
- TypeScript
- Tailwind CSS 4
- Pinia
- Lucide Vue icons
- Local mock data and simulated frontend behavior

No database, backend framework, real authentication, payment gateway, or financial transaction is implemented.

## Features

- Customer storefront, categories, search, filters, sorting, pagination, and product details
- A permanent catalog of 5,000 deterministic campus-oriented products
- Stock-aware cart quantities, removal, persistence, simulated checkout, and order confirmation
- Demonstration customer registration, login, profile, saved addresses, order history, and order details
- Administrator dashboard, catalog and category management, inventory, orders, payments, customers, and reports
- Responsive customer and administrator layouts with loading, empty, validation, success, and error states

## Demonstration accounts

The frontend-only login uses these existing mock accounts:

- Customer: `mikaela.santos@example.edu` / `campus`
- Customer: `daniel.reyes@example.edu` / `campus`
- Administrator: `admin@example.edu` / `campus123`

Customer and administrator credentials are intentionally separate. Frontend registration creates customer-only accounts, hashes the entered password with browser Web Crypto, and stores the credential metadata and session in localStorage. This is a frontend academic simulation only: browser-stored credentials are not production-secure and must not be used as real authentication.

## Backend integration status

CampusCart remains fully usable in mock mode and does not require an API server. A future API base URL is reserved in runtime configuration, but there is no HTTP client and setting `NUXT_PUBLIC_API_BASE_URL` does not send requests. Browser credentials, session state, and business records remain demonstration data, not production authentication or database persistence.

## Requirements

- Node.js `26.13.1` or a compatible supported release
- npm `11.20.0`

## Setup

```bash
npm install
npm run postinstall
npm run dev
```

The development server normally starts at `http://localhost:3000`.

## Quality checks

```bash
npm run postinstall
npm run typecheck
npm run lint
npm run build
```

## Project documentation

- [Project brief](docs/PROJECT_BRIEF.md)
- [Requirements](docs/REQUIREMENTS.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Proposed API contract](docs/API_CONTRACT.md)
- [ERD integration map](docs/BACKEND_INTEGRATION_MAP.md)
- [Backend handoff checklist](docs/BACKEND_HANDOFF_CHECKLIST.md)
