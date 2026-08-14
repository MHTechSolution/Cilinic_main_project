import { api } from "./client";

export interface BackendCategoryRef {
  id: string;
  name: string;
  description?: string | null;
}

export interface BackendSupplierRef {
  id: string;
  supplierName: string;
}

export interface BackendMedicine {
  id: string;
  medicineCode: string;
  medicineName: string;
  genericName: string | null;
  brandName: string | null;
  manufacturer: string | null;
  company: string | null;
  categoryId: string | null;
  category: BackendCategoryRef | null;
  supplierId: string | null;
  supplier: BackendSupplierRef | null;
  batchNumber: string | null;
  manufacturingDate: string | null;
  expiryDate: string;
  purchasePrice: number;
  sellingPrice: number;
  stockQuantity: number;
  minimumStock: number;
  unit: string | null;
  storageLocation: string | null;
  barcode: string | null;
  description: string | null;
  imagePath: string | null;
  status: "active" | "archived";
  createdAt: string;
  updatedAt: string;
}

export interface BackendStockHistoryEntry {
  id: string;
  medicineId: string;
  changeType: "increase" | "decrease";
  quantity: number;
  reason: string;
  note: string | null;
  createdAt: string;
}

/** Fetches the clinic's whole inventory in one request. A single clinic's
 * catalog is small enough (tens to low thousands of items) that paginating
 * this in the UI isn't worth the complexity — MedicineTable already does
 * its own client-side paging via TanStack Table. */
export function listMedicines(status: "active" | "archived" | "all" = "all"): Promise<BackendMedicine[]> {
  const query = new URLSearchParams({
    status,
    limit: "2000",
    sortBy: "createdAt",
    sortOrder: "desc",
  });
  return api.get<BackendMedicine[]>(`/medicines?${query.toString()}`);
}

export function getMedicine(id: string): Promise<BackendMedicine> {
  return api.get<BackendMedicine>(`/medicines/${id}`);
}

export function createMedicine(payload: Record<string, unknown>): Promise<BackendMedicine> {
  return api.post<BackendMedicine>("/medicines", payload);
}

export function updateMedicine(id: string, payload: Record<string, unknown>): Promise<BackendMedicine> {
  return api.put<BackendMedicine>(`/medicines/${id}`, payload);
}

export function archiveMedicine(id: string): Promise<BackendMedicine> {
  return api.patch<BackendMedicine>(`/medicines/${id}/archive`);
}

export function restoreMedicine(id: string): Promise<BackendMedicine> {
  return api.patch<BackendMedicine>(`/medicines/${id}/restore`);
}

export function deleteMedicine(id: string): Promise<null> {
  return api.delete<null>(`/medicines/${id}`);
}

export function adjustStock(
  id: string,
  delta: number,
  reason: string,
  note?: string,
): Promise<BackendMedicine> {
  return api.post<BackendMedicine>(`/medicines/${id}/stock-adjust`, { delta, reason, note });
}

export function listStockHistory(id: string): Promise<BackendStockHistoryEntry[]> {
  return api.get<BackendStockHistoryEntry[]>(`/medicines/${id}/stock-history`);
}
