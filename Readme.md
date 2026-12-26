# Variedades Carolina — Multi-Module ERP

> **Status:** Active Development (In Progress)

A tailored, high-performance multi-module Enterprise Resource Planning (ERP) system engineered to address the operational challenges of retail businesses operating in volatile economic environments. 

The architecture prioritizes explicit query control, transactional integrity, and low-latency financial calculations to help store owners mitigate inflation, handle foreign exchange dynamics, and automate daily cashier workflows.

---

## Economic Context & Core Problem Solved

Operating a retail business in an unstable currency market introduces significant friction:
- **Price Instability:** Manual price adjustments based on fluctuating foreign exchange rates lead to margin erosion.
- **Cash Flow Overhead:** Managing cash advances (*avances de efectivo*) and manual phone top-up plan calculations consumes valuable employee time.
- **Credit & Debt Drift:** Informal credit lines (*deudores*) require strict ledger tracking to prevent capital loss.

**Variedades Carolina** automates these processes through explicit database-driven markup rules, real-time foreign exchange integration (Central Bank rates), and automated transaction logging.

---

## Key Features & Architectural Roadmap

### Currently Implemented
- **Authentication & Security:** JWT-based authentication (Bearer header and HttpOnly cookie), bcrypt password hashing with a secret pepper, role-based authorization (`Administrador` / `Trabajador`), and `me` + user listing endpoints.
- **Inventory Module:** Product catalog with image upload, soft delete, cost basis, profit margin, IVA and low-stock thresholds; categories and measurement units; stock movements and their history (filtered and paginated); low-stock alerts; IVA catalog; and the minimum cash bill setting.
- **Dynamic Product Pricing Engine:** Retail price in VES computed from the product cost in USD, its profit margin and IVA, using the latest official USD rate and rounded to the configured minimum cash bill.
- **Currency Module:**
  - **Official USD rate:** fetched automatically twice a day (Caracas time) from the official BCV rate published by `ve.dolarapi.com`, plus manual registration and paginated history. Only the official USD rate is supported; EUR is out of scope.
  - **Banks catalog** with soft delete.
  - **Mobile payment accounts** linked to a bank, a user and a payment type, with activation/deactivation.
  - **Payment types** catalog.
  - **Operator tariffs** stored as JSON per operator, with soft delete and reuse of the operator name after deletion.
- **Role-aware UI:** Workers (`Trabajador`) get read-only management screens; write actions are hidden in the frontend and rejected by the API.

### Planned & In-Development Features
- **General Ledger & Sales Engine:** Immutable transaction records tracking sales, payment methods, and daily register balances.
- **Debtors & Credit Ledger (*Deudores*):** Dedicated ledger tracking outstanding customer debt, partial payments, credit limits, and overdue aging reports.
- **Automated Cash Advances (*Avances de Efectivo*):** Commission-based payout calculator applying configurable fee percentages to cash advance operations.
- **Telecom Top-up Automation (*Planes de Recarga*):** Mobile top-up plan directory built on top of the operator tariffs catalog.
- **Deployment & Operations:** Production setup on a headless Linux server: non-root user, fail2ban, firewall, Go binary with the frontend embedded, TLS reverse proxy, and tested database backups.

---

## API Overview

All endpoints live under `/api/v1`. Except for `POST /auth/login`, routes require a valid JWT; write operations on the inventory and currency catalogs require the `Administrador` role.

| Group | Base path | Highlights |
| --- | --- | --- |
| Auth | `/auth` | `login`, `logout`, `me`, `users` |
| Inventory | `/inventory` | `products` (list, detail, search, alerts, low-stock, update, delete), `categories`, `measurement-units`, `moviments`, `historial`, `iva`, `settings/minimum-cash` |
| Currency | `/currency` | `rates` (latest, recent, history, create), `banks`, `mobile-payments`, `payment-types`, `operator-tariffs` |

Interactive documentation is served at `/swagger/index.html`.

---

## Technology Stack

- **Backend:** **Go** utilizing the **Gin** framework. Implements raw SQL execution and explicit connection pooling via `pgxpool` on **PostgreSQL** for maximum query control, transaction safety, and execution performance. Uses `gocron` for scheduled jobs (daily rate sync) and includes native Swagger/OpenAPI specifications.
- **Frontend:** **React** with **TypeScript**, **Vite**, **React Router**, **TanStack Query**, **Tailwind CSS**, and **lucide-react**.
- **Development Tooling:** `pnpm` for frontend dependencies. The repository is split into `backend/` and `frontend/`.

---

## Quickstart (Development Setup)

### Prerequisites
- Node.js & `pnpm`
- Go 1.26+ (the module targets 1.26.3)
- PostgreSQL 17 or newer (the included dump uses `transaction_timeout`, available from PostgreSQL 17)

### Running the Backend (Go)
```bash
# 1. From the repository root, create the database and load the schema
createdb variedades_carolina
psql variedades_carolina < variedades_carolina_DB.sql

# 2. Move into the backend and create your environment file
cd backend
cp .env.example .env

# 3. Fill in the values in .env (database, JWT and allowed image types)

# 4. Run the API
go run ./src
```

> The dump creates all schemas, tables, constraints and the base catalogs (roles, payment types, tax rates, categories, units and stock movements). It is safe to run more than once: `IF NOT EXISTS` and existence checks prevent failures and duplicated seed rows.

> The daily rate job calls `https://ve.dolarapi.com`, so the backend needs outbound internet access to sync the official USD rate. Rates can also be registered manually through `POST /api/v1/currency/rates`.

### Running the Frontend (React)

```Bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
pnpm install

# 3. Start Vite development server
pnpm run dev
```

* Frontend: http://localhost:5173

* Backend API: http://localhost:8082/api/v1

* Swagger Docs: http://localhost:8082/swagger/index.html

Uploaded product images are stored in `backend/uploads/products` and served from `http://localhost:8082/uploads/...`.