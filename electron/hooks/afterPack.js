// electron-builder `afterPack` hook.
//
// Why this exists: better-sqlite3 and bcrypt (backend/node_modules) are
// native addons, compiled against a specific Node.js ABI. In production,
// electron/main.js spawns the backend using Electron's own binary as the
// Node runtime (ELECTRON_RUN_AS_NODE=1) so end users don't need Node.js
// installed — but Electron's bundled Node uses a *different* ABI than the
// plain Node.js used for `npm install` during development. Without this
// step, the packaged app's better-sqlite3/bcrypt binaries fail to load on
// first launch with an error like "was compiled against a different
// Node.js version".
//
// This hook runs after electron-builder has copied backend/node_modules
// into the packaged app (resources/backend/node_modules, per
// electron-builder.yml's extraResources) and rebuilds ONLY that copy for
// Electron's ABI. The backend's own source node_modules — used by
// `npm run dev` / `npm run electron:dev` — is never touched, so normal
// development is completely unaffected by this.

const path = require("node:path");
const fs = require("node:fs");

const NATIVE_MODULES = ["better-sqlite3", "bcrypt"];

module.exports = async function afterPack(context) {
  const backendResourceDir = path.join(context.appOutDir, "resources", "backend");
  const backendModulesDir = path.join(backendResourceDir, "node_modules");

  if (!fs.existsSync(backendModulesDir)) {
    throw new Error(
      `[afterPack] Expected ${backendModulesDir} to exist (copied via electron-builder.yml's ` +
        "extraResources). Did `npm run build:backend` run before packaging?",
    );
  }

  // Resolved the same way Node itself would from this file's location —
  // walks up to the hoisted root node_modules, so it reflects exactly the
  // Electron version actually being packaged.
  const electronVersion = require("electron/package.json").version;

  const { Arch } = require("electron-builder");
  const arch = Arch[context.arch];

  const { rebuild } = require("@electron/rebuild");

  console.log(
    `[afterPack] Rebuilding native backend modules (${NATIVE_MODULES.join(", ")}) for ` +
      `Electron ${electronVersion} (${arch})...`,
  );

  await rebuild({
    buildPath: backendResourceDir,
    electronVersion,
    arch,
    force: true,
    onlyModules: NATIVE_MODULES,
  });

  console.log("[afterPack] Native backend module rebuild complete.");
};
