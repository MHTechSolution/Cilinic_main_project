
# Clinic Medicine Management System — Plan (Revised)

Frontend-only, production-quality UI. TanStack Start + TypeScript + Tailwind + shadcn/ui + React Hook Form + Zod + TanStack Table + Recharts + Lucide. All data mocked in-memory (persisted to localStorage). No backend; data layer is abstracted so a backend can slot in later.

## Design System

- Palette: white base, medical blue primary, medical green accent, soft grays. Semantic status colors (red/orange/yellow/green) for expiry & stock.
- Tokens updated in `src/styles.css` (light + dark). Class-based dark mode with toggle persisted to localStorage.
- Rounded cards, soft shadows, smooth transitions, skeleton loaders, sonner toasts, shadcn Dialog + AlertDialog (confirm on archive/delete).

## Routing (TanStack Router, file-based — `src/routes/`)

> Note: TanStack Start uses `src/routes/`, not `src/pages/`. The requested "pages" concept maps 1:1 onto route files. Reusable UI still gets grouped under `src/components/{dashboard,medicine,supplier,category,report,settings,ui}` as requested.

```
src/routes/
  __root.tsx
  index.tsx                       (redirect → /login or /dashboard)
  login.tsx
  _app.tsx                        (auth gate + sidebar/header shell)
  _app.dashboard.tsx
  _app.medicines.index.tsx
  _app.medicines.new.tsx
  _app.medicines.$id.tsx          (details page)
  _app.medicines.$id.edit.tsx
  _app.categories.tsx
  _app.suppliers.tsx
  _app.reports.tsx
  _app.settings.tsx
```

## Folder Structure

```
src/
  components/
    ui/                (shadcn primitives)
    layouts/           (AppShell, Sidebar, Header, NotificationsPanel)
    dashboard/         (StatCard, StockChart, ExpiryChart, LowStockChart, CategoryPie, QuickAdd)
    medicine/          (MedicineTable, MedicineForm, MedicineCard, StatusBadge, ExpiryCountdown, ImageUploader, StockHistoryList, TimelineList)
    supplier/
    category/
    report/
    settings/
    common/            (EmptyState, ConfirmDialog, Skeletons, ExportMenu)
  hooks/               (useMedicines, useCategories, useSuppliers, useAuditLog, useNotifications, useAuth, useTheme)
  lib/
    mock/              (seed data, id helpers)
    utils/             (date, currency, csv, expiry helpers)
    store/             (Zustand stores: medicines, categories, suppliers, auditLog, settings, auth — all persisted to localStorage)
    types/             (Medicine, Category, Supplier, StockEntry, AuditEntry, Notification, ClinicSettings)
    schemas/           (Zod schemas per entity)
  routes/              (TanStack routes — see above)
  styles.css
```

## Mock Auth

Single role: Clinic Manager. Demo credentials shown on login card. Auth stored in `authStore` (localStorage). `_app.tsx` gate redirects unauthenticated users to `/login`. Logout clears store.

## Data Layer

Zustand stores wrap all entities with CRUD actions. Every mutation also appends an entry to the `auditLog` store. Swapping to a backend later means replacing store methods with server-function calls; components stay unchanged.

## Feature Set

### 1. Dashboard (`/dashboard`)
- Stat cards: Total Medicines, Low Stock, Expired, Total Categories.
- **Quick Add** button: `+ Add Medicine` → opens Add Medicine dialog/route.
- **Charts** (Recharts):
  - Monthly Stock Added (bar)
  - Low Stock Trend (line)
  - Expiry Trend (line)
  - Category distribution (pie)
- Recent activity feed (from audit log) + Expiring-soon list.

### 2. Notifications Panel (top-right Bell)
Popover with grouped items:
- N Medicines Expiring
- N Low Stock
- N Recently Added
Click item → navigates to filtered medicine list. Unread badge on bell.

### 3. Medicines List (`/medicines`)
- TanStack Table: Image, Name, Company, Manufacturer, Category, Batch, Expiry (with countdown), Purchase Price, Selling Price, Stock, Status, Actions.
- Toggle: **Active** / **Archived** tabs.
- Filters: All / In Stock / Out of Stock / Low Stock / Expired / Expiring Soon / Newest / Oldest.
- Sorting, pagination, Refresh.
- **Better Search** across: Medicine name, Batch, Supplier, Company, Manufacturer, Barcode, Category.
- **Export menu**: Export PDF, Export Excel, Export CSV, Print (all UI placeholders wired to toast).
- **Import menu**: Import Excel, Import CSV (UI placeholders).
- Row actions: View, Edit, **Archive** (soft delete via AlertDialog). A hard-delete option is available only from the Archived tab, also with confirm.

### 4. Add / Edit Medicine Form
- React Hook Form + Zod. All fields with placeholders.
- Sections: Basic Info (Name, Generic, Brand, **Company**, **Manufacturer**), Classification (Category, Unit, Barcode), Batch & Dates (Batch #, Mfg Date, Expiry Date), Pricing (Purchase, Selling), Stock (Qty, Min Level, Storage Location, Supplier), **Image Uploader with live preview**, Description.
- Save → store update + audit entry + toast.

### 5. Medicine Details Page (`/medicines/$id`)
Professional layout, not just table row:
- Header: image, name, status badges, quick actions (Edit, Archive, Adjust Stock).
- **Information** card (all fields).
- **Expiry** card with countdown ("Expires in 12 Days" / "Expires in 4 Months" / "Expired 8 Days Ago").
- **Supplier** card (linked supplier details).
- **Stock History** list: `+50 Purchased — 12 Jul`, `-10 Expired — 18 Jul`, etc. "Adjust Stock" dialog captures quantity delta + reason (Purchased / Sold / Expired / Damaged / Correction / Other) and appends to history + audit log.
- **Timeline** (created, edited, archived, stock adjustments) sourced from audit log.

### 6. Expiry Countdown Component
Reusable `<ExpiryCountdown date={...} />`:
- Expired → red badge "Expired N Days Ago"
- ≤30 days → yellow "Expires in N Days"
- 30–365 days → neutral "Expires in N Months"
- >1 year → subtle "Expires in N Years"

### 7. Low Stock Alert
Orange badge "⚠ Low Stock" when `qty < minStockLevel`; gray "Out of Stock" when 0; green "In Stock" otherwise.

### 8. Archive Instead of Delete
Every medicine has `status: 'active' | 'archived'`. Default action is Archive (reversible from Archived tab via Restore). Permanent delete only available on archived items with an explicit confirm. Same pattern optional for categories/suppliers.

### 9. Categories (`/categories`)
Grid of category cards with medicine count. Add/Edit/Delete via dialog. Seeded with the listed examples.

### 10. Suppliers (`/suppliers`)
Table with Name, Company, Phone, Email, Address, Notes. Add/Edit/Delete via dialog. Linked to medicines by id.

### 11. Reports (`/reports`)
Tabs: Inventory, Low Stock, Expired, Supplier, Summary. Placeholder Recharts + tables. Export/Print buttons (UI only).

### 12. Settings (`/settings`)
Clinic Name, Logo (upload + preview), Manager Name, Phone, Email, Address, Theme (Light/Dark/System), Language. Save persists to store + toast.

### 13. Audit Logs
Global `auditLog` store; every create/edit/archive/restore/stock-adjust appends `{ actor, action, entity, entityId, timestamp, meta }`. Surfaced on Dashboard recent-activity and Medicine Details timeline. Ready to sync to backend later.

## Empty States & Skeletons
Reusable `<EmptyState />` (icon + title + description + CTA like "Add your first medicine") and `<TableSkeleton />` / `<CardSkeleton />` used across list pages.

## Packages to Add
`zustand`, `recharts`, `@tanstack/react-table`, `date-fns` (if not already present).

## Out of Scope
Patients, appointments, prescriptions, doctors, billing, pharmacy sales, real auth, real database, real file storage. Import/Export/Print are UI-only placeholders.

## Deliverable
A polished, responsive, dark-mode-capable Clinic Medicine Inventory app with archive-not-delete, stock history, notifications, dashboard charts, professional details pages, expiry countdowns, and audit logs — all mock-data-driven and ready for backend integration.
