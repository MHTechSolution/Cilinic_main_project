export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface JwtPayload {
  sub: string; // manager id
  name: string;
  email: string;
  role: string;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const STOCK_REASONS = ["Purchased", "Sold", "Expired", "Damaged", "Correction", "Other"] as const;
export type StockReason = (typeof STOCK_REASONS)[number];

export const MEDICINE_STATUSES = ["active", "archived"] as const;
export type MedicineStatus = (typeof MEDICINE_STATUSES)[number];

export const AUDIT_ACTIONS = [
  "create",
  "update",
  "archive",
  "restore",
  "delete",
  "stock_adjust",
  "login",
  "logout",
  "change_password",
] as const;
export type AuditAction = (typeof AUDIT_ACTIONS)[number];

export const AUDIT_ENTITIES = ["medicine", "category", "supplier", "settings", "auth"] as const;
export type AuditEntity = (typeof AUDIT_ENTITIES)[number];
