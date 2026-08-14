import { create } from "zustand";
import type { ClinicSettings } from "../types";
import * as settingsApi from "../api/settings";
import { toBackendSettingsPayload, toFrontendSettings } from "../adapters/settings.adapter";
import { ApiError } from "../api/client";
import { toast } from "sonner";

interface SettingsStore extends ClinicSettings {
  isLoading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  update: (patch: Partial<ClinicSettings>) => Promise<void>;
}

function errorMessage(err: unknown, fallback: string): string {
  return err instanceof ApiError ? err.message : fallback;
}

const DEFAULTS: ClinicSettings = {
  clinicName: "MediCare Clinic",
  logo: null,
  managerName: "Clinic Manager",
  phone: "",
  email: "",
  address: "",
  theme: "system",
  language: "English",
};

export const useSettingsStore = create<SettingsStore>()((set, get) => ({
  ...DEFAULTS,
  isLoading: false,
  error: null,

  fetchAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await settingsApi.getSettings();
      set({ ...toFrontendSettings(data), isLoading: false });
    } catch (err) {
      const message = errorMessage(err, "Failed to load settings");
      set({ isLoading: false, error: message });
      // Settings failing to load shouldn't be a jarring toast on every
      // page — the sidebar/header just show sensible defaults instead.
    }
  },

  update: async (patch) => {
    const previous: ClinicSettings = { ...get() };
    set(patch); // optimistic — theme especially should apply instantly
    try {
      const updated = await settingsApi.updateSettings(toBackendSettingsPayload(patch));
      set(toFrontendSettings(updated));
      toast.success("Settings saved");
    } catch (err) {
      set(previous); // rollback
      toast.error(errorMessage(err, "Failed to save settings"));
    }
  },
}));
