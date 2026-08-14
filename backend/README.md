# Clinic Medicine Inventory Management System — Backend

A production-quality, **fully offline** backend for a single-computer clinic
inventory system. No cloud services, no external database, no internet
connection required to run. Everything lives in one local SQLite file
(`clinic.db`) on the same Windows PC that runs the app.

Built with: **Node.js · Express.js · TypeScript · Prisma ORM · SQLite (via
`better-sqlite3` driver adapter) · JWT · bcrypt · Zod · Multer**.

---

## Frontend Integration Status

Done. The `clinic-stock-keeper-main` frontend now calls this API for
everything (auth, medicines, categories, suppliers, settings, audit logs,
stock history, dashboard stats) via a thin adapter layer that translates
between the frontend's field names (`name`, `quantity`, `category` as a
string) and this backend's schema (`medicineName`, `stockQuantity`,
`categoryId`). Every Zustand store kept its exact original API, so no
frontend component, page, or design changed.

See `INTEGRATION.md` in the frontend project for the full breakdown of
what changed and how to run both projects together.

---

## Project Structure

```
clinic-backend/
├── prisma/
│   ├── schema.prisma        # All 7 tables, relations, indexes
│   └── seed.ts              # Creates default manager + sample data
├── src/
│   ├── config/env.ts        # Zod-validated environment config
│   ├── database/prisma.ts   # PrismaClient singleton (better-sqlite3 adapter)
│   ├── types/                # Shared TS types + Express Request augmentation
│   ├── schemas/               # Zod request-validation schemas (per resource)
│   ├── middleware/            # auth, validate, error, notFound, upload
│   ├── repositories/          # Raw Prisma queries only — no business logic
│   ├── services/              # Business logic, orchestration, audit logging
│   ├── controllers/           # Thin HTTP layer — parse req, call service, respond
│   ├── routes/                # Express routers per resource + aggregator
│   ├── utils/                 # ApiError, ApiResponse, asyncHandler, logger,
│   │                           #   medicine code generator, expiry/stock status
│   ├── app.ts                # Express app assembly (middleware, routes)
│   └── server.ts             # Process entry point, graceful shutdown
├── uploads/medicines/        # Uploaded medicine images (served at /uploads)
├── .env.example
├── package.json
└── tsconfig.json
```

**Clean architecture flow:** `routes → middleware(validate/auth) → controller
→ service (business rules + audit logging) → repository (Prisma queries) →
SQLite`. No layer skips another. Repositories are the *only* place that
imports the Prisma client directly, so swapping SQLite for PostgreSQL later
(see below) never touches services or controllers.

---

## Setup (one-time, needs internet to download npm packages)

> Like any Node.js project, installing dependencies the first time
> downloads packages from npm. After that, **the app itself runs 100%
> offline** — no runtime network calls, no cloud APIs, no telemetry.

```bash
cd clinic-backend
cp .env.example .env          # then edit JWT_SECRET at minimum
npm install
npm run prisma:generate
npm run prisma:migrate        # applies prisma/migrations — creates all 7 tables
npm run seed                  # creates default manager + sample data
npm run dev                   # starts the API on http://localhost:4000
```

`prisma/migrations/` is included in this project (not generated on the
fly), so `prisma:migrate` just applies the SQL already there — it will
create `clinic_managers`, `categories`, `suppliers`, `medicines`,
`stock_history`, `audit_logs`, and `settings` every time, deterministically.

**If you're re-running this after an earlier broken attempt** (e.g. a
`clinic.db` that got created without all its tables), delete the old
database file first so Migrate starts clean:

```bash
rm -f clinic.db clinic.db-journal
npm run prisma:migrate
```

Or run `npx prisma migrate reset` instead, which does the same thing plus
re-seeds automatically.

Or run all of the above (except `.env` setup) in one shot:

```bash
npm run setup
```

### Default login (created by the seed script)

```
Email:    manager@clinic.test   (or whatever you set in SEED_MANAGER_EMAIL)
Password: ChangeMe@123          (or whatever you set in SEED_MANAGER_PASSWORD)
```

**Change this password immediately** via `PUT /api/auth/change-password`
after your first login — the seed credentials are meant only to get you
into the system.

### Production on the clinic PC

```bash
npm run build
npm start
```

This starts a plain Node process listening on `PORT` (default `4000`).
Run it with a Windows service manager (e.g. [pm2](https://pm2.keymetrics.io/)
with `pm2-windows-startup`, or NSSM) so it restarts automatically if the PC
reboots.

---

## Database

- **Engine:** SQLite, single file `clinic.db` in the project root (path
  configurable via `DATABASE_URL` in `.env`).
- **Driver:** `better-sqlite3`, wired in through Prisma's `driverAdapters`
  preview feature (`@prisma/adapter-better-sqlite3`). You get Prisma's type
  safety and migrations *and* the raw performance/simplicity of
  better-sqlite3, as requested.
- **Tables created automatically** the first time you run
  `npm run prisma:migrate` (or `prisma migrate deploy` in production): Clinic
  Manager, Category, Supplier, Medicine, Stock History, Audit Log, Settings.
  The migration SQL for all of this already lives in `prisma/migrations/` —
  Migrate applies it, it doesn't need to generate it live.
- **Backups:** since everything is one file, backing up the clinic's data is
  just copying `clinic.db` somewhere safe (e.g. a scheduled copy to a USB
  drive or network folder) — no dump/restore tooling needed.

### If `@prisma/adapter-better-sqlite3` fails to install or generate

Driver adapters are a fast-moving Prisma preview feature. If your Prisma
version doesn't support it or the package isn't available when you run
`npm install`, fall back to Prisma's built-in SQLite engine (still fully
offline, still one local file — the only difference is Prisma's own Rust
query engine talks to the file instead of the better-sqlite3 driver):

1. In `prisma/schema.prisma`, remove `previewFeatures = ["driverAdapters"]`.
2. In `src/database/prisma.ts`, replace the adapter-based client with:
   ```ts
   export const prisma = global.__prisma ?? new PrismaClient();
   ```
3. In `prisma/seed.ts`, do the same (`new PrismaClient()`, no adapter).
4. Remove `better-sqlite3` and `@prisma/adapter-better-sqlite3` from
   `package.json` if you want (they'll just be unused otherwise).

---

## Ready for PostgreSQL later

Every query goes through `src/repositories/*.ts` using Prisma Client only —
no raw/SQLite-specific SQL anywhere in business logic. To move to
PostgreSQL when the clinic grows past a single machine:

1. Change `provider = "sqlite"` to `provider = "postgresql"` in
   `schema.prisma`.
2. Point `DATABASE_URL` at a Postgres connection string.
3. Drop the better-sqlite3 driver adapter (Postgres doesn't need it) — use
   `@prisma/adapter-pg` or Prisma's default Postgres engine instead.
4. Run `prisma migrate dev` again.

No service, controller, or route code changes.

---

## Authentication

- JWT bearer tokens (`Authorization: Bearer <token>`), signed with
  `JWT_SECRET`, expiring after `JWT_EXPIRES_IN` (default 12h — a full clinic
  shift).
- Passwords hashed with bcrypt (`BCRYPT_SALT_ROUNDS`, default 12).
- `POST /api/auth/register` is only open publicly when **no** Clinic
  Manager account exists yet (first-run setup). After that, creating more
  accounts requires an existing valid token.
- Login is rate-limited (20 attempts / 15 minutes / IP) to slow down
  brute-force attempts even on a LAN.
- Medicine/category/supplier **read** endpoints (`GET`) are open without a
  token (handy for a read-only display); all writes require auth. Flip this
  by moving `router.use(requireAuth)` above the `GET` routes in
  `src/routes/medicine.routes.ts` etc. if you want reads locked down too.

---

## Business Rules Implemented

- **Medicine code auto-generation:** `MED-000001`, `MED-000002`, ... —
  computed from the highest existing code inside a DB transaction on every
  create, so it's gap-free and race-safe even with the (unlikely, on a
  single-user desktop app) case of two near-simultaneous creates.
- **Archive instead of delete:** `PATCH /:id/archive` sets `status =
  "archived"`. Medicines are never hard-deleted this way.
- **Permanent delete only for archived medicines:** `DELETE /:id` returns
  `400 Bad Request` unless the medicine's status is already `archived`.
- **Low Stock:** computed on every read as `stockQuantity < minimumStock`
  (returned as `stockStatus: "Low Stock" | "Out of Stock" | "In Stock"` on
  every medicine object — not stored, always fresh).
- **Expiry status:** computed on every read as `expiryStatus: "Expired" |
  "Expiring Soon" | "Valid"`, using `EXPIRY_WARNING_DAYS` (default 30) from
  `.env` as the "soon" threshold.
- **Stock adjustment → Stock History:** `POST /:id/stock-adjust` always
  creates a `StockHistory` row (in the same DB transaction as the quantity
  update) recording the signed delta, reason, and optional note. Direct
  edits to `stockQuantity` via `PUT /:id` are intentionally blocked — all
  stock changes must go through this endpoint so the history stays
  trustworthy.
- **Audit log on every action:** every create/update/archive/restore/
  delete/stock-adjust/login/logout/change-password call writes an
  `AuditLog` row (`user`, `action`, `entity`, `entityId`, `details`), fired
  from the service layer so no code path can skip it. Logging failures are
  caught and logged themselves — they never block the primary operation.

---

## API Reference

Base URL: `http://localhost:4000/api`. All responses follow:

```json
{ "success": true, "message": "...", "data": { ... } }
```

List endpoints add `"pagination": { "page", "limit", "total", "totalPages" }`.
Errors: `{ "success": false, "message": "...", "errors": [ ... ] }`.

### Auth
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/auth/setup-status` | — | `{ setupComplete: boolean }` |
| POST | `/auth/register` | Open only if no manager exists yet, else requires token | |
| POST | `/auth/login` | — | Rate-limited. Returns `{ token, user }` |
| POST | `/auth/logout` | ✅ | Audit-logged only (JWT is stateless) |
| GET | `/auth/me` | ✅ | Current manager profile |
| PUT | `/auth/change-password` | ✅ | `{ currentPassword, newPassword }` |

### Medicines
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/medicines` | — | Filters: `search, status(active/archived/all), categoryId, supplierId, lowStock, expiryStatus, sortBy, sortOrder, page, limit` |
| GET | `/medicines/:id` | — | |
| GET | `/medicines/:id/stock-history` | — | |
| POST | `/medicines` | ✅ | Auto-generates `medicineCode`; creates initial stock history if `stockQuantity > 0` |
| PUT | `/medicines/:id` | ✅ | `stockQuantity` not editable here — use stock-adjust |
| PATCH | `/medicines/:id/archive` | ✅ | |
| PATCH | `/medicines/:id/restore` | ✅ | |
| DELETE | `/medicines/:id` | ✅ | 400 unless already archived |
| POST | `/medicines/:id/stock-adjust` | ✅ | `{ delta, reason, note? }`; `reason` ∈ Purchased/Sold/Expired/Damaged/Correction/Other |
| POST | `/medicines/:id/image` | ✅ | multipart/form-data, field `image` |

### Categories / Suppliers
| Method | Path | Auth |
|---|---|---|
| GET | `/categories`, `/suppliers` | — |
| GET | `/categories/:id`, `/suppliers/:id` | — |
| POST/PUT | same | ✅ |
| DELETE | same | ✅ (blocked with 409 if medicines still reference it) |

### Settings
| Method | Path | Auth |
|---|---|---|
| GET | `/settings` | — |
| PUT | `/settings` | ✅ |

### Audit Logs & Dashboard
| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/audit-logs` | ✅ | Filters: `entity, action, user, entityId, from, to, page, limit` |
| GET | `/dashboard/stats` | ✅ | Totals, low/out-of-stock counts, expired/expiring-soon counts, stock value, recent movements & audit entries |
| GET | `/health` | — | Liveness check |

---

## Security Checklist

- ✅ bcrypt password hashing (cost factor from `.env`)
- ✅ JWT auth with expiry
- ✅ Zod validation on every mutating endpoint (body/params/query)
- ✅ Centralized error handling — no stack traces leak in production
- ✅ SQL injection protection — 100% Prisma parameterized queries, zero raw SQL
- ✅ `helmet` security headers, CORS restricted to localhost (any port) plus the configured origin list
- ✅ Login rate limiting
- ✅ Upload validation — image MIME-type allowlist + size cap (`.env`)

---

## Environment Variables

See `.env.example` for the full list with comments. Key ones:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | `file:./clinic.db` — local SQLite file |
| `PORT` | API port (default 4000) |
| `CORS_ORIGIN` | Comma-separated allowed origins for the frontend |
| `JWT_SECRET` | **Change before real use** |
| `EXPIRY_WARNING_DAYS` | Threshold for "Expiring Soon" |
| `SEED_MANAGER_*` | First-run admin account created by `npm run seed` |

---

## Next Steps

- **Frontend integration is done.** The `clinic-stock-keeper-main`
  frontend now calls this API for everything — see `INTEGRATION.md` in
  that project for exactly what changed and how to run both together.
- Consider adding automated tests (Jest/Vitest + Supertest) — not included
  here to keep the initial handoff focused, but the layered architecture
  makes them straightforward to add per-service.
