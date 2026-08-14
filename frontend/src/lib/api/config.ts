// Everything here runs on the clinic's local machine. The backend is a
// separate Node/Express process (see the accompanying clinic-backend
// project) started independently, normally on http://localhost:4000.
//
// Override with a .env file (VITE_API_URL=http://localhost:4000/api) if the
// backend runs on a different port — no code changes needed.
const rawBaseUrl =
  (import.meta.env.VITE_API_URL as string | undefined)?.trim() || "http://localhost:4000/api";

export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

// The backend serves everything else (uploads, health check) from its root,
// not under /api — derive that root so we can resolve any relative paths
// the API returns (e.g. an uploaded image path).
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");
