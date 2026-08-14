import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { env } from "./config/env";
import routes from "./routes";
import { errorMiddleware } from "./middleware/error.middleware";
import { notFoundMiddleware } from "./middleware/notFound.middleware";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");

  // This app is designed to run only on a clinic's local machine/LAN, but
  // we still apply sane security headers and a restricted CORS origin list
  // as defense in depth.
  app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

  const LOCALHOST_ORIGIN_RE = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
  app.use(
    cors({
      origin: (origin, callback) => {
        // No Origin header (e.g. curl, same-origin, some Electron/webview
        // contexts) — allow, since this app never leaves the local machine.
        if (!origin) return callback(null, true);
        if (LOCALHOST_ORIGIN_RE.test(origin) || env.CORS_ORIGINS.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} is not allowed by CORS`));
      },
      credentials: true,
    }),
  );
  // Raised from a typical 2mb default: the frontend sends medicine photos
  // and the clinic logo as base64 data URLs in ordinary JSON requests
  // (imagePath/logoPath are plain TEXT columns), and base64 inflates the
  // original file size by roughly a third.
  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ extended: true }));

  if (env.NODE_ENV !== "test") {
    app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));
  }

  // Serve uploaded medicine images statically so the frontend can render
  // them directly from imagePath (e.g. /uploads/medicines/xyz.png).
  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

  app.use("/api", routes);

  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}
