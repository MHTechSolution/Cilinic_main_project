import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthState } from "../types";
import * as authApi from "../api/auth";
import { ApiError, onUnauthorized } from "../api/client";
import { clearToken, setToken } from "../api/token";

// Shown on the login screen as a convenience hint. Matches the account the
// backend's seed script creates — change it there (and here) if you seed a
// different manager.
export const DEMO_CREDENTIALS = { email: "manager@clinic.test", password: "ChangeMe@123" };

interface AuthStore extends AuthState {
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      authenticated: false,
      name: "",
      email: "",

      login: async (email, password) => {
        try {
          const { token, user } = await authApi.login(email, password);
          setToken(token);
          set({ authenticated: true, name: user.name, email: user.email });
          return { ok: true };
        } catch (err) {
          const message = err instanceof ApiError ? err.message : "Could not reach the server. Is it running?";
          return { ok: false, error: message };
        }
      },

      logout: () => {
        // Fire-and-forget: the audit trail entry is nice to have but the
        // manager should be signed out locally instantly either way.
        authApi.logout().catch(() => {});
        clearToken();
        set({ authenticated: false, name: "", email: "" });
      },
    }),
    { name: "cmms-auth" },
  ),
);

// If any API call comes back 401 (expired/invalid token), drop the local
// session too so the UI reflects reality instead of showing a stale
// "signed in" state that every request will keep rejecting.
onUnauthorized(() => {
  useAuthStore.setState({ authenticated: false, name: "", email: "" });
});
