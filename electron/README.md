# Electron Shell

Wraps the existing frontend + backend in a desktop window. No business
logic lives here — `main.js` starts/loads the two existing projects, and
`first-run-setup.js` only creates the SQLite file from the migrations
this project already ships.

## What works

**`npm run electron:dev`** (from the repo root) — starts the backend dev
server, the frontend dev server, and an Electron window pointed at the
frontend's dev URL, all together.

**`npm run electron:build`** (from the repo root) — builds the backend,
builds the frontend for Electron (see below), rebuilds native backend
modules for Electron's ABI, and produces an installer via electron-builder.
Fully wired end to end; see "Production packaging, step by step" below for
what each part does.

## The one real decision this made: the frontend's build target

The frontend's normal `npm run build` targets Nitro's `cloudflare-module`
preset (set by `@lovable.dev/vite-tanstack-config`) — correct for
deploying to the web, but it produces a Cloudflare Worker bundle, which
needs a Workers runtime, not a plain desktop window.

`frontend/vite.config.ts` now has a second target, gated behind an
`ELECTRON_TARGET=1` env var so **the default `npm run build` (web deploy)
is completely unchanged**: when that var is set, Nitro is configured with
its own built-in `node-server` preset instead — a plain local Node HTTP
server (listens on `process.env.PORT`) that also serves the built static
assets. `main.js` spawns this exactly like the backend, entirely offline.

The root script `build:electron:frontend` sets `ELECTRON_TARGET=1` (and
`VITE_API_URL=http://localhost:4000/api`, matching the fixed backend port
below) and is what `electron:build` calls instead of the normal `build`.

## Production packaging, step by step

1. **`npm run build:backend`** — unchanged; compiles `backend/src` to
   `backend/dist`.
2. **`npm run build:electron:frontend`** — builds the frontend to
   `frontend/.output-electron/{server,public}` (see above).
3. **`npm run electron:prepare-backend`** (`scripts/prepare-backend-deploy.js`)
   assembles `electron/.backend-deploy/` — a standalone copy of
   `backend/dist` + `backend/prisma` (schema/migrations only — stray dev
   `.db` files filtered out) + a **real, non-hoisted** `node_modules`.
   This step exists because this repo uses npm workspaces, which hoists
   shared dependencies — including native ones like `better-sqlite3` and
   `bcrypt`, and the generated Prisma client — up into the repo's *root*
   `node_modules`, not `backend/node_modules`. Pointing electron-builder
   straight at `backend/node_modules` would silently package an installer
   missing them. This script runs an isolated `npm install` in
   `.backend-deploy` (outside the workspace tree, so nothing hoists away)
   and copies over the already-generated Prisma client. Needs network
   access (or a warm npm cache) the same as any other `npm install`.
4. **`electron-builder`** (`npm run electron:pack`) copies, per
   `electron-builder.yml`'s `extraResources`:
   - `electron/.backend-deploy` → `resources/backend`
   - `frontend/.output-electron/server` and `.../public` →
     `resources/frontend/{server,public}`
5. **`afterPack` hook** (`hooks/afterPack.js`) rebuilds `better-sqlite3`
   and `bcrypt` — both native addons — inside the just-copied
   `resources/backend/node_modules`, targeting Electron's own Node ABI via
   `@electron/rebuild`. This only touches the packaged copy; your own
   `backend/node_modules` (used by `npm run dev`) is never touched, so dev
   mode is unaffected.
6. **NSIS** produces `release/Clinic Medicine Inventory-Setup-<version>.exe`
   — one-click install (no wizard, no admin rights needed), with a desktop
   and Start Menu shortcut.

## What happens the first time someone runs the installed app

1. `main.js` resolves per-user, writable paths under
   `app.getPath('userData')` (e.g.
   `%APPDATA%/Clinic Medicine Inventory` on Windows).
2. If `clinic.db` doesn't exist there yet, `first-run-setup.js`:
   - creates it and applies `backend/prisma/migrations/*/migration.sql`
     verbatim (via `better-sqlite3` directly — no Prisma CLI/engines needed
     just to create a database), and
   - creates the one Clinic Manager account the app needs (the login
     screen has no "create account" UI) — same defaults the dev seed
     script uses: `manager@clinic.test` / `ChangeMe@123` (also written to
     `First-Run-Login.txt` in that same folder, and shown once in a
     dialog). Change the password from Settings after signing in.
3. A per-install JWT secret is generated once and saved alongside the DB
   (`app-config.json`), reused on every later launch — nothing is baked
   into the installer.
4. `main.js` spawns the backend (`resources/backend/dist/server.js`) with
   `DATABASE_URL` pointing at that `clinic.db`, and its working directory
   set to the same per-user folder — the backend already resolves its
   `uploads/` folder relative to `process.cwd()` (see
   `backend/src/app.ts`), so uploaded medicine images land there
   automatically, no backend code changes needed.
5. `main.js` spawns the frontend (`resources/frontend/server/index.mjs`)
   the same way, waits for its port to open, then loads it in the window.

Both processes run using Electron's own binary as the Node runtime
(`ELECTRON_RUN_AS_NODE=1`), so the installed app needs no separate
Node.js, npm, or internet access.

## Files

- `main.js` — window + backend/frontend process lifecycle, first-run
  bootstrap wiring
- `first-run-setup.js` — creates the DB + initial account on first launch
  (see above)
- `preload.js` — empty scaffold (contextIsolation on, nodeIntegration
  off); add `contextBridge` APIs here if you need native desktop features
  later — the frontend still talks to the backend over plain HTTP, not
  Electron IPC
- `electron-builder.yml` — packaging config (installer target, what gets
  bundled)
- `hooks/afterPack.js` — native module rebuild (see step 5 above)
- `.backend-deploy/` — generated by `../scripts/prepare-backend-deploy.js`
  (see step 3 above); not committed, rebuilt fresh on every
  `electron:build`
