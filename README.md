# Clinic Management System

One repository containing the Clinic Medicine Inventory System's frontend,
backend, and Electron desktop shell. Runs entirely offline, on a single
machine — no cloud services, no external database.

```
clinic-management-system/
├── frontend/     React (TanStack Start) app — unchanged from the standalone project
├── backend/      Node/Express/Prisma/SQLite API — unchanged from the standalone project
├── electron/     Desktop shell wrapping both (see electron/README.md)
├── package.json  Root scripts that run both together
└── README.md     This file
```

**Nothing inside `frontend/` or `backend/` was redesigned, rebuilt, or
rewritten to create this repository.** Both folders are exactly the two
projects you had, moved into one repo and wired together with root-level
scripts (via npm workspaces). Each keeps its own `package.json`, its own
`.env.example`, its own README, and works exactly as it did standalone —
you can still `cd backend && npm run dev` or `cd frontend && npm run dev`
directly if you want to run just one.

## Quick start

```bash
npm install       # installs frontend + backend + electron in one pass
```

Then, one-time database setup (creates `backend/clinic.db` and seeds a
default manager account):

```bash
cp backend/.env.example backend/.env    # edit JWT_SECRET at minimum
npm run setup:db
```

Then, every time you want to work on it:

```bash
npm run dev        # backend + frontend together, in one terminal
```

The backend logs its own lines prefixed `BACKEND`, the frontend
`FRONTEND` — both run in the same terminal via `concurrently`, so `Ctrl+C`
stops both at once.

Login with the seeded account: `manager@clinic.test` / `ChangeMe@123`
(change it after logging in — see `backend/README.md`).

## Root scripts

| Script | What it does |
|---|---|
| `npm install` | Installs all three workspaces (frontend, backend, electron) |
| `npm run dev` | Runs backend + frontend dev servers together |
| `npm run build` | Builds backend (`tsc`) then frontend (`vite build`) |
| `npm run start` | Runs backend's compiled server + frontend's preview server together (see note below) |
| `npm run setup:db` | One-time: generates the Prisma client, runs migrations, seeds a default manager account |
| `npm run electron:dev` | Backend + frontend dev servers + an Electron window pointed at them — see `electron/README.md` |
| `npm run electron:build` | Builds backend + frontend (Electron target), stages a standalone backend copy, rebuilds native modules for Electron, and produces a Windows installer — see `electron/README.md` |

Need to run just one side? `npm run dev:backend`, `npm run dev:frontend`,
`npm run build:backend`, `npm run build:frontend` all work too — or just
`cd backend` / `cd frontend` and use that project's own scripts directly,
exactly as before.

> **`npm run start` note:** the backend's `start` script runs its real
> compiled production server. The frontend doesn't have an equivalent
> "run the production build locally" script for the *web* build (which
> targets Cloudflare) — `start:frontend` falls back to `vite preview`, a
> reasonable local stand-in. The **Electron** build is different: it has
> its own local-server target (`npm run build:electron:frontend`) made
> specifically to run standalone — see `electron/README.md`.

## Staying offline

- The backend is a local Express server backed by a local SQLite file
  (`backend/clinic.db`) — see `backend/README.md` for the full offline
  guarantee and security notes.
- The frontend talks only to that local backend (`http://localhost:4000`
  by default) — see `frontend/INTEGRATION.md` for exactly how that's
  wired.
- `npm install` itself needs internet the first time (downloading
  packages, as with any Node project) — after that, running the app needs
  none.

## SQLite location

Unchanged from the standalone backend: in dev, `backend/clinic.db`, right
inside the backend folder, exactly as before — nothing about where the
database lives changed by moving into this repo.

The one exception is a **packaged Electron app**, where the install
directory is normally read-only, so `electron/main.js` redirects the
database to a per-user data folder instead when running that way. That's
an Electron-packaging detail, not a change to the backend itself — see
`electron/README.md`.

## Electron / desktop packaging

`npm run electron:dev` (development) and `npm run electron:build`
(a distributable Windows installer, fully offline) both work end to end.
See `electron/README.md` for exactly what each build step does and what
happens the first time someone runs the installed app.

## A note on package managers

The frontend was originally set up with Bun (`frontend/bun.lock`,
`frontend/bunfig.toml`) as a standalone project. This repo's root
orchestration uses npm workspaces, which works fine alongside that — npm
manages its own resolution across all three workspaces via a root
`package-lock.json`, and `frontend/bun.lock` is simply unused now (kept
in place rather than deleted, since removing files from the frontend
project wasn't part of this reorganization). If you'd rather use Bun for
everything, Bun supports the same `workspaces` field in the root
`package.json` — `bun install` at the root works as a drop-in alternative
to `npm install`.
