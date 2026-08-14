// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Electron packaging needs a build it can run completely offline as a plain
// local process. The default `npm run build` here targets Nitro's
// "cloudflare-module" preset (for the normal web deploy) — that produces a
// Cloudflare Worker bundle, which needs a Workers runtime and is not
// loadable by a desktop window.
//
// Set by the root `build:electron:frontend` script only — `npm run build`
// (web/Cloudflare) is completely unaffected by this and keeps using the
// library's default preset exactly as before.
const isElectronBuild = process.env.ELECTRON_TARGET === "1";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  ...(isElectronBuild
    ? {
        // Nitro's built-in "node-server" preset: a plain Node HTTP server
        // (listens on process.env.PORT) that also serves the built static
        // assets (serveStatic: true). electron/main.js spawns this exactly
        // like the backend — no separate static file server needed, and
        // no Cloudflare/Workers runtime required.
        nitro: {
          preset: "node-server",
          output: {
            dir: ".output-electron",
            serverDir: "server",
            publicDir: "public",
          },
        },
      }
    : {}),
});
