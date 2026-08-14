// Stores the JWT issued by the real backend on login. This is genuine
// session state (so a page refresh doesn't log the manager out) — not mock
// inventory data — so it's the one thing in this app that still touches
// localStorage directly.
const TOKEN_KEY = "cmms-auth-token";

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string): void {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // ignore storage failures (e.g. private browsing) — session just won't persist
  }
}

export function clearToken(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore
  }
}
