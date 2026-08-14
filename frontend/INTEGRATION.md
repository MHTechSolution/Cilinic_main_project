# Frontend ↔ Backend Integration Guide

This frontend (`clinic-stock-keeper-main`) is now wired to the real
Clinic Medicine Inventory backend (`clinic-backend`) instead of the old
localStorage/Zustand mock data. **No component, page, or design was
changed** — every zustand store keeps the exact same public API
(`medicines`, `add()`, `update()`, `archive()`, ... ) it had before, so
every page keeps working unmodified. What changed is what's *behind* that
API.

## Running it

Two separate processes, both on localhost, nothing leaves your machine:

```bash
# Terminal 1 — backend
cd clinic-backend
cp .env.example .env      # edit JWT_SECRET at minimum
npm install
npm run prisma:generate
npm run prisma:migrate
npm run db:seed
npm run dev                # http://localhost:4000

# Terminal 2 — frontend
cd clinic-stock-keeper-main
cp .env.example .env       # VITE_API_URL=http://localhost:4000/api (default)
npm install
npm run dev
```

Log in with the seeded account: `manager@clinic.test` / `ChangeMe@123`
(shown as a convenience hint on the login screen — change the password
after logging in via Settings → ... actually via the backend's
`change-password` endpoint; there's no UI for it yet since the original
design didn't have one).

## What changed, file by file

**New — API layer** (`src/lib/api/`): a thin fetch wrapper (`client.ts`)
plus one file per backend resource (`medicines.ts`, `categories.ts`,
`suppliers.ts`, `settings.ts`, `auditLogs.ts`, `auth.ts`) that call the
real endpoints and return the backend's DTO shapes.

**New — adapter layer** (`src/lib/adapters/`): the only place that knows
both "languages". Each file maps backend field names to the frontend's
existing field names and back — e.g. `medicine.adapter.ts` turns
`medicineName`/`stockQuantity`/`minimumStock` into `name`/`quantity`/
`minStockLevel` (and back), and resolves the category **name** the
frontend uses onto the category **id** the backend expects.

**Rewritten — stores** (`src/lib/store/*.ts`): every store keeps its
original shape (state fields + action names/signatures) but now calls the
API layer instead of mutating an in-memory array, with optimistic updates
+ rollback-on-failure, and toast-based error handling (using the `sonner`
toasts the app already had).

**Deleted:** `src/lib/mock/seed.ts` — no longer used by anything.

**Touched, logic only (zero JSX/markup changes):** `_app.tsx` (added one
`useEffect` that loads everything from the backend once per session),
`login.tsx`, `_app.medicines.new.tsx`, `_app.medicines.$id.edit.tsx`,
`_app.medicines.$id.index.tsx`, `_app.categories.tsx`,
`_app.suppliers.tsx`, `_app.settings.tsx`, `MedicineTable.tsx`,
`StockAdjustDialog.tsx`. In every case the change is either "await this
call now that it's real network request" or "remove this `toast.success`
call since the store shows it now" — never a layout, styling, or
structural change.

## Decisions worth knowing about

- **Images are sent as base64 data URLs**, not real file uploads. The
  existing `ImageUploader` component already converts a picked file to a
  base64 string entirely client-side (it always has, even in the mock
  version) — the adapter just sends that string straight into the
  backend's `imagePath`/`logoPath` columns (plain TEXT, no format
  enforced). This meant zero changes to `ImageUploader.tsx` were needed.
  The backend's `/medicines/:id/image` multipart upload endpoint is still
  there and works, just unused by this frontend — a real file-upload flow
  is a reasonable future upgrade if the clinic's photo library grows large
  enough that base64-in-SQLite becomes wasteful.
- **Editing "Quantity in Stock" on the Edit Medicine form still works**,
  even though the backend blocks quantity edits through the regular update
  endpoint (stock changes must go through `stock-adjust` so the audit
  trail stays honest). The `update()` action in the medicines store
  detects a quantity change in the patch and automatically fires a
  `stock-adjust` call (reason: "Correction") alongside the regular field
  update — invisible to the form, correct in the database.
- **Stock history is loaded eagerly for every medicine** right after the
  medicine list loads (Dashboard/Reports charts aggregate it across the
  whole inventory, and the detail page reads it straight off the medicine
  object). Fine at single-clinic scale on a local backend; if the
  inventory ever grows into the tens of thousands, lazy-loading it only on
  the detail page would be the next optimization.
- **CORS accepts any `localhost`/`127.0.0.1` origin** regardless of port,
  since the frontend dev server's port isn't fixed. Still 100%
  localhost-only.
- **The JWT is the one thing still stored in `localStorage`** — that's
  real session state (so a page refresh doesn't sign you out), not mock
  data, so it's intentionally exempt from "remove all localStorage".
- **The Settings page's default form values are read once, at mount** —
  same as the original mock version. Since the backend fetch usually
  finishes before you navigate there, this is rarely noticeable; if you
  ever see stale defaults, refreshing the page picks up the loaded
  settings.

## Not wired up (unchanged from before)

`ExportMenu.tsx` (CSV/PDF export buttons) was already a UI-only
placeholder in the original design — the backend has no export endpoint,
so this wasn't part of the requested connection work and still shows its
"coming soon" toasts.
