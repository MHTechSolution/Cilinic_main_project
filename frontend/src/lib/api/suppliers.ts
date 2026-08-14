import { api } from "./client";

export interface BackendSupplier {
  id: string;
  supplierName: string;
  company: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: { medicines: number };
}

export function listSuppliers(): Promise<BackendSupplier[]> {
  return api.get<BackendSupplier[]>("/suppliers");
}

export function createSupplier(payload: Record<string, unknown>): Promise<BackendSupplier> {
  return api.post<BackendSupplier>("/suppliers", payload);
}

export function updateSupplier(id: string, payload: Record<string, unknown>): Promise<BackendSupplier> {
  return api.put<BackendSupplier>(`/suppliers/${id}`, payload);
}

export function deleteSupplier(id: string): Promise<null> {
  return api.delete<null>(`/suppliers/${id}`);
}
