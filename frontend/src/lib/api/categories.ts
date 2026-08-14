import { api } from "./client";

export interface BackendCategory {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  _count?: { medicines: number };
}

export function listCategories(): Promise<BackendCategory[]> {
  return api.get<BackendCategory[]>("/categories");
}

export function createCategory(payload: { name: string; description?: string | null }): Promise<BackendCategory> {
  return api.post<BackendCategory>("/categories", payload);
}

export function updateCategory(
  id: string,
  payload: Partial<{ name: string; description: string | null }>,
): Promise<BackendCategory> {
  return api.put<BackendCategory>(`/categories/${id}`, payload);
}

export function deleteCategory(id: string): Promise<null> {
  return api.delete<null>(`/categories/${id}`);
}
