// First-run database bootstrap for the packaged (production) app.
//
// Runs once, from electron/main.js, the first time the app starts on a
// given machine (i.e. whenever the SQLite file doesn't exist yet in the
// per-user app-data folder). It does exactly two things, both read
// straight from the existing backend project rather than re-implementing
// anything:
//
//   1. Creates the SQLite file and applies backend/prisma/migrations/*
//      verbatim (the real migration.sql files this project already ships —
//      nothing here invents or changes schema).
//   2. Creates the one Clinic Manager account the app needs to be usable.
//      This mirrors exactly what `npm run setup:db` (prisma migrate + the
//      seed script) does in development — the seed script's own defaults
//      for SEED_MANAGER_EMAIL/PASSWORD ("manager@clinic.test" /
//      "ChangeMe@123") are reused here because they're literally what the
//      frontend's login screen displays as DEMO_CREDENTIALS
//      (frontend/src/lib/store/auth.ts) — the login page has no
//      "create account" UI, so an installed app is unusable without this.
//      (Everything else the seed script creates — sample categories,
//      suppliers, demo medicines — is optional demo data, not required for
//      the app to function, and is intentionally skipped so a fresh
//      install starts with a real, empty inventory.)
//
// Uses better-sqlite3 + bcrypt directly (both already bundled as backend
// runtime dependencies, see electron-builder.yml's extraResources and
// hooks/afterPack.js) — no Prisma CLI/engines needed at runtime just to
// create a database.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const DEFAULT_MANAGER = {
  name: "Clinic Manager",
  email: "manager@clinic.test",
  password: "ChangeMe@123",
};

function listMigrationSqlFiles(migrationsDir) {
  if (!fs.existsSync(migrationsDir)) return [];
  return fs
    .readdirSync(migrationsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort() // migration folder names are timestamp-prefixed, so this is chronological
    .map((name) => ({ name, file: path.join(migrationsDir, name, "migration.sql") }))
    .filter(({ file }) => fs.existsSync(file));
}

function applyMigrations(db, migrationsDir) {
  // Mirrors Prisma's own migration-tracking table, so a real `prisma
  // migrate deploy` run against this same database later (e.g. after a
  // future update ships a new migration) correctly sees these as applied.
  db.exec(`
    CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
      "id" TEXT PRIMARY KEY,
      "checksum" TEXT NOT NULL,
      "finished_at" DATETIME,
      "migration_name" TEXT NOT NULL,
      "logs" TEXT,
      "rolled_back_at" DATETIME,
      "started_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "applied_steps_count" INTEGER UNSIGNED NOT NULL DEFAULT 0
    );
  `);

  const alreadyApplied = new Set(
    db.prepare(`SELECT "migration_name" FROM "_prisma_migrations"`).all().map((r) => r.migration_name),
  );

  for (const { name, file } of listMigrationSqlFiles(migrationsDir)) {
    if (alreadyApplied.has(name)) continue;

    const sql = fs.readFileSync(file, "utf8");
    const checksum = crypto.createHash("sha256").update(sql).digest("hex");

    db.exec(sql);

    db.prepare(
      `INSERT INTO "_prisma_migrations"
         ("id", "checksum", "finished_at", "migration_name", "started_at", "applied_steps_count")
       VALUES (?, ?, CURRENT_TIMESTAMP, ?, CURRENT_TIMESTAMP, 1)`,
    ).run(crypto.randomUUID(), checksum, name);
  }
}

/** Self-healing, like settings.repository.ts's `get()` — safe to call even
 * if a manager already exists (e.g. the DB file existed but was empty). */
function ensureInitialManager(db, bcrypt) {
  const hasManager = db.prepare(`SELECT 1 FROM "clinic_managers" LIMIT 1`).get();
  if (hasManager) return null;

  const passwordHash = bcrypt.hashSync(DEFAULT_MANAGER.password, 12);
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO "clinic_managers"
       ("id", "name", "email", "passwordHash", "role", "isActive", "createdAt", "updatedAt")
     VALUES (?, ?, ?, ?, 'admin', 1, ?, ?)`,
  ).run(crypto.randomUUID(), DEFAULT_MANAGER.name, DEFAULT_MANAGER.email, passwordHash, now, now);

  return { email: DEFAULT_MANAGER.email, password: DEFAULT_MANAGER.password };
}

/**
 * @param {object} opts
 * @param {string} opts.dbPath            Absolute path the SQLite file should live at.
 * @param {string} opts.migrationsDir     Absolute path to the bundled backend/prisma/migrations.
 * @param {string} opts.backendModulesDir Absolute path to the bundled backend/node_modules
 *                                        (rebuilt for Electron's ABI — see hooks/afterPack.js).
 * @returns {{ credentials: { email: string, password: string } | null }}
 */
function ensureDatabase({ dbPath, migrationsDir, backendModulesDir }) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  const Database = require(path.join(backendModulesDir, "better-sqlite3"));
  const bcrypt = require(path.join(backendModulesDir, "bcrypt"));

  const db = new Database(dbPath);
  try {
    applyMigrations(db, migrationsDir);
    const credentials = ensureInitialManager(db, bcrypt);
    return { credentials };
  } finally {
    db.close();
  }
}

module.exports = { ensureDatabase, DEFAULT_MANAGER };
