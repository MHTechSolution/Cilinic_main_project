import { api } from "./client";

export interface BackendManager {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  token: string;
  user: BackendManager;
}

export function login(email: string, password: string): Promise<LoginResponse> {
  return api.post<LoginResponse>("/auth/login", { email, password });
}

export function me(): Promise<BackendManager> {
  return api.get<BackendManager>("/auth/me");
}

export function logout(): Promise<null> {
  return api.post<null>("/auth/logout");
}

export function changePassword(currentPassword: string, newPassword: string): Promise<null> {
  return api.put<null>("/auth/change-password", { currentPassword, newPassword });
}
