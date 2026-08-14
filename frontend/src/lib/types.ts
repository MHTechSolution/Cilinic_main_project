export type MedicineStatus = "active" | "archived";

export type StockReason =
  | "Purchased"
  | "Sold"
  | "Expired"
  | "Damaged"
  | "Correction"
  | "Other";

export interface StockEntry {
  id: string;
  date: string; // ISO
  delta: number;
  reason: StockReason;
  note?: string;
}

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  brandName: string;
  company: string;
  manufacturer: string;
  category: string;
  batchNumber: string;
  mfgDate: string; // ISO date
  expiryDate: string; // ISO date
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  minStockLevel: number;
  unit: string;
  storageLocation: string;
  supplierId: string | null;
  barcode: string;
  description: string;
  image: string | null; // data URL or URL
  status: MedicineStatus;
  stockHistory: StockEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  createdAt: string;
}

export type AuditAction =
  | "create"
  | "update"
  | "archive"
  | "restore"
  | "delete"
  | "stock_adjust"
  | "login"
  | "logout";

export type AuditEntity = "medicine" | "category" | "supplier" | "settings" | "auth";

export interface AuditEntry {
  id: string;
  actor: string;
  action: AuditAction;
  entity: AuditEntity;
  entityId: string;
  entityName: string;
  timestamp: string;
  meta?: Record<string, unknown>;
}

export interface ClinicSettings {
  clinicName: string;
  logo: string | null;
  managerName: string;
  phone: string;
  email: string;
  address: string;
  theme: "light" | "dark" | "system";
  language: string;
}

export interface AuthState {
  authenticated: boolean;
  name: string;
  email: string;
}
