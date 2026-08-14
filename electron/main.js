// Electron main process for the Clinic Medicine Inventory System.
//
// This file only wraps the existing frontend + backend — it contains no
// business logic of its own (that all still lives in backend/src and
// frontend/src, completely untouched). Two modes:
//
//   DEV   (npm run electron:dev at the repo root): the backend and
//         frontend dev servers are started separately (by that root
//         script, via `concurrently`); this window just points at the
//         frontend's dev server URL and retries until it's ready.
//
//   PROD  (a packaged/installed app): this process spawns the backend's
//         built output AND the frontend's built output as two local child
//         processes (both run with Electron's own binary as the Node
//         runtime, so no separate Node.js install is required), pointing
//         the backend's SQLite file at a writable per-user folder, then
//         loads the frontend from its local server. Nothing here ever
//         reaches the network — see electron/README.md for the full
//         breakdown of what happens on first launch.

const { app, BrowserWindow, dialog } = require("electron");
const path = require("node:path");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const crypto = require("node:crypto");
const net = require("node:net");

const isDev = !app.isPackaged;

// Fixed, not randomized: the frontend's production build bakes
// VITE_API_URL in at BUILD time (see the root `build:electron:frontend`
// script), so the backend must listen on the same port here at RUNTIME
// that the frontend was built expecting. Override both together if you
// ever need a different port.
const BACKEND_PORT = process.env.BACKEND_PORT || "4000";
const FRONTEND_PORT = process.env.FRONTEND_PORT || "4173";

const DEV_FRONTEND_URL = process.env.ELECTRON_START_URL || "http://localhost:5173";

let mainWindow = null;
let backendProcess = null;
let frontendProcess = null;

// ---------------------------------------------------------------------------
// Per-user writable app data (production only)
// ---------------------------------------------------------------------------

/** Packaged apps run from a read-only install directory, so nothing the
 * backend needs to write (the SQLite file, uploaded images) can live next
 * to the app itself. Everything writable lives under Electron's
 * conventional per-user data folder instead. */
function getPaths() {
  const userDataDir = app.getPath("userData");
  return {
    userDataDir,
    dbPath: path.join(userDataDir, "clinic.db"),
    // The backend resolves its own `uploads/` folder relative to
    // process.cwd() (see backend/src/app.ts and upload.middleware.ts) —
    // unchanged here. We just point the backend's working directory at
    // this folder (see startBackend below) so that resolution lands
    // somewhere writable, and it's auto-created by the backend itself on
    // first request/module load.
    backendCwd: userDataDir,
    configPath: path.join(userDataDir, "app-config.json"),
    firstRunNoticePath: path.join(userDataDir, "First-Run-Login.txt"),
    backendResourceDir: path.join(process.resourcesPath, "backend"),
    backendEntry: path.join(process.resourcesPath, "backend", "dist", "server.js"),
    backendModulesDir: path.join(process.resourcesPath, "backend", "node_modules"),
    migrationsDir: path.join(process.resourcesPath, "backend", "prisma", "migrations"),
    frontendEntry: path.join(process.resourcesPath, "frontend", "server", "index.mjs"),
  };
}

/** A per-install JWT signing secret, generated once and reused across
 * restarts (so the app doesn't sign everyone out every time it's closed
 * and reopened). Never shipped in the installer — created fresh, locally,
 * on first launch. */
function getOrCreateAppConfig(paths) {
  if (fs.existsSync(paths.configPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(paths.configPath, "utf8"));
      if (existing.jwtSecret) return existing;
    } catch {
      // Corrupt/unreadable — fall through and regenerate below.
    }
  }

  const config = { jwtSecret: crypto.randomBytes(48).toString("hex") };
  fs.mkdirSync(path.dirname(paths.configPath), { recursive: true });
  fs.writeFileSync(paths.configPath, JSON.stringify(config, null, 2), "utf8");
  return config;
}

/** Creates the SQLite database (and the one manager account the login
 * screen needs — see first-run-setup.js) the first time the app runs on
 * this machine. Safe to call on every launch: it's a no-op once the DB
 * already has a manager account. */
function ensureDatabaseReady(paths) {
  const { ensureDatabase } = require(path.join(__dirname, "first-run-setup.js"));

  const isFirstRun = !fs.existsSync(paths.dbPath);

  const { credentials } = ensureDatabase({
    dbPath: paths.dbPath,
    migrationsDir: paths.migrationsDir,
    backendModulesDir: paths.backendModulesDir,
  });

  if (credentials) {
    const notice =
      `Clinic Medicine Inventory — first-run login\n` +
      `${"=".repeat(44)}\n\n` +
      `Email:    ${credentials.email}\n` +
      `Password: ${credentials.password}\n\n` +
      `Please sign in and change this password from Settings as soon as ` +
      `possible.\n`;
    try {
      fs.writeFileSync(paths.firstRunNoticePath, notice, "utf8");
    } catch (err) {
      console.error("[electron] Could not write first-run credentials notice:", err);
    }

    if (isFirstRun) {
      dialog.showMessageBoxSync({
        type: "info",
        title: "Clinic Medicine Inventory — first-run setup",
        message: "Your clinic database has been created.",
        detail:
          `Sign in with:\n\nEmail: ${credentials.email}\nPassword: ${credentials.password}\n\n` +
          `Please change this password after signing in. These credentials are ` +
          `also saved to:\n${paths.firstRunNoticePath}`,
      });
    }
  }
}

// ---------------------------------------------------------------------------
// Backend + frontend process management (production only — in dev both are
// already running via `npm run dev:backend` / `npm run dev:frontend`)
// ---------------------------------------------------------------------------

function spawnLocalServer(entry, { cwd, env, label }) {
  if (!fs.existsSync(entry)) {
    console.error(
      `[electron] ${label} entry not found at ${entry}. Did the packaging build step run first ` +
        "(npm run build:backend / build:electron:frontend)? See electron/README.md.",
    );
    return null;
  }

  // Running a bundled script with Electron's own binary as if it were
  // plain Node — the standard way to avoid requiring a separate Node.js
  // install on the end user's machine.
  const child = spawn(process.execPath, [entry], {
    cwd,
    env: { ...process.env, ELECTRON_RUN_AS_NODE: "1", NODE_ENV: "production", ...env },
    stdio: "inherit",
  });

  child.on("exit", (code) => {
    console.log(`[electron] ${label} process exited with code ${code}`);
  });

  return child;
}

function startBackend(paths, config) {
  if (isDev) return; // already running via the root dev script

  ensureDatabaseReady(paths);

  backendProcess = spawnLocalServer(paths.backendEntry, {
    cwd: paths.backendCwd,
    label: "Backend",
    env: {
      PORT: BACKEND_PORT,
      DATABASE_URL: `file:${paths.dbPath}`,
      JWT_SECRET: config.jwtSecret,
    },
  });

  backendProcess?.on("exit", () => {
    backendProcess = null;
  });
}

function startFrontend(paths) {
  if (isDev) return; // already running via the root dev script

  frontendProcess = spawnLocalServer(paths.frontendEntry, {
    cwd: path.dirname(paths.frontendEntry),
    label: "Frontend",
    env: { PORT: FRONTEND_PORT },
  });

  frontendProcess?.on("exit", () => {
    frontendProcess = null;
  });
}

function stopChildProcesses() {
  if (backendProcess) {
    backendProcess.kill();
    backendProcess = null;
  }
  if (frontendProcess) {
    frontendProcess.kill();
    frontendProcess = null;
  }
}

// ---------------------------------------------------------------------------
// Window creation
// ---------------------------------------------------------------------------

function loadWithRetry(win, url, attemptsLeft = 30) {
  win.loadURL(url).catch(() => {
    if (attemptsLeft <= 0) {
      win.loadURL(
        `data:text/html,${encodeURIComponent(
          `<h2>Could not reach ${url}</h2><p>Make sure the server is running, then reload.</p>`,
        )}`,
      );
      return;
    }
    setTimeout(() => loadWithRetry(win, url, attemptsLeft - 1), 1000);
  });
}

/** Waits for a local TCP port to accept connections before resolving —
 * used in production so we don't hand the window a URL before the
 * just-spawned local server has actually opened its port yet. */
function waitForPort(port, { host = "127.0.0.1", attemptsLeft = 30 } = {}) {
  return new Promise((resolve) => {
    const tryOnce = (remaining) => {
      const socket = net.connect({ port, host }, () => {
        socket.end();
        resolve(true);
      });
      socket.on("error", () => {
        socket.destroy();
        if (remaining <= 0) {
          resolve(false);
          return;
        }
        setTimeout(() => tryOnce(remaining - 1), 500);
      });
    };
    tryOnce(attemptsLeft);
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.once("ready-to-show", () => mainWindow?.show());

  if (isDev) {
    loadWithRetry(mainWindow, DEV_FRONTEND_URL);
    mainWindow.webContents.openDevTools({ mode: "detach" });
    return;
  }

  // Production: the frontend is our own locally-spawned node-server
  // instance (see startFrontend above) — wait for its port to actually be
  // listening, then load it, same as dev but against a local server
  // instead of a dev server.
  const prodUrl = process.env.ELECTRON_START_URL || `http://localhost:${FRONTEND_PORT}`;
  waitForPort(Number(FRONTEND_PORT)).then(() => loadWithRetry(mainWindow, prodUrl));
}

// ---------------------------------------------------------------------------
// App lifecycle
// ---------------------------------------------------------------------------

app.whenReady().then(() => {
  const paths = isDev ? null : getPaths();
  const config = paths ? getOrCreateAppConfig(paths) : null;

  if (paths) startBackend(paths, config);
  startFrontend(paths);
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  stopChildProcesses();
  if (process.platform !== "darwin") app.quit();
});

app.on("before-quit", stopChildProcesses);
