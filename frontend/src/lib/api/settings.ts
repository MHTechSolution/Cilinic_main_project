import { api } from "./client";

export interface BackendSettings {
  id: string;
  clinicName: string;
  managerName: string;
  phone: string;
  email: string;
  address: string;
  logoPath: string | null;
  theme: "light" | "dark" | "system";
  language: string;
  updatedAt: string;
}

export function getSettings(): Promise<BackendSettings> {
  return api.get<BackendSettings>("/settings");
}

export function updateSettings(payload: Record<string, unknown>): Promise<BackendSettings> {
  return api.put<BackendSettings>("/settings", payload);
}
