import type { Medicine, StockEntry, StockReason } from "@/lib/types";
import type { BackendMedicine, BackendStockHistoryEntry } from "@/lib/api/medicines";
import { API_ORIGIN } from "@/lib/api/config";

/** Resolves whatever the backend put in imagePath into something an <img>
 * tag can use directly: a base64 data URL passes through unchanged, an
 * absolute URL passes through unchanged, and a server-relative path (e.g.
 * from a real file upload) gets the API's origin prefixed. */
export function resolveImageUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith("data:") || /^https?:\/\//.test(path)) return path;
  if (path.startsWith("/")) return `${API_ORIGIN}${path}`;
  return path;
}

export function toFrontendStockEntry(dto: BackendStockHistoryEntry): StockEntry {
  return {
    id: dto.id,
    date: dto.createdAt,
    delta: dto.quantity,
    reason: dto.reason as StockReason,
    note: dto.note ?? undefined,
  };
}

export function toFrontendMedicine(dto: BackendMedicine, stockHistory: StockEntry[] = []): Medicine {
  return {
    id: dto.id,
    name: dto.medicineName,
    genericName: dto.genericName ?? "",
    brandName: dto.brandName ?? "",
    company: dto.company ?? "",
    manufacturer: dto.manufacturer ?? "",
    category: dto.category?.name ?? "",
    batchNumber: dto.batchNumber ?? "",
    mfgDate: dto.manufacturingDate ?? "",
    expiryDate: dto.expiryDate,
    purchasePrice: dto.purchasePrice,
    sellingPrice: dto.sellingPrice,
    quantity: dto.stockQuantity,
    minStockLevel: dto.minimumStock,
    unit: dto.unit ?? "",
    storageLocation: dto.storageLocation ?? "",
    supplierId: dto.supplierId ?? null,
    barcode: dto.barcode ?? "",
    description: dto.description ?? "",
    image: resolveImageUrl(dto.imagePath),
    status: dto.status,
    stockHistory,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt,
  };
}

/** Shape the frontend form works with (MedicineFormValues), passed through
 * to the adapter as-is so this file is the only place that knows about the
 * backend's different field names. */
export interface MedicineFieldSet {
  name: string;
  genericName: string;
  brandName: string;
  company: string;
  manufacturer: string;
  category: string;
  batchNumber: string;
  mfgDate: string;
  expiryDate: string;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
  minStockLevel: number;
  unit: string;
  storageLocation: string;
  supplierId: string | null;
  barcode: string;
  description: string;
  image: string | null;
}

interface CategoryRef {
  id: string;
  name: string;
}

function resolveCategoryId(categoryName: string, categories: CategoryRef[]): string | null {
  if (!categoryName) return null;
  return categories.find((c) => c.name === categoryName)?.id ?? null;
}

/** Full create payload — every field is present on the frontend form, so
 * every field is mapped. `stockQuantity` IS included here: on create there
 * is no prior history to protect, and the backend itself records the
 * initial StockHistory entry when stockQuantity > 0. */
export function toBackendCreatePayload(v: MedicineFieldSet, categories: CategoryRef[]): Record<string, unknown> {
  return {
    medicineName: v.name,
    genericName: v.genericName || null,
    brandName: v.brandName || null,
    company: v.company || null,
    manufacturer: v.manufacturer || null,
    categoryId: resolveCategoryId(v.category, categories),
    supplierId: v.supplierId,
    batchNumber: v.batchNumber || null,
    manufacturingDate: v.mfgDate || null,
    expiryDate: v.expiryDate,
    purchasePrice: v.purchasePrice,
    sellingPrice: v.sellingPrice,
    stockQuantity: v.quantity,
    minimumStock: v.minStockLevel,
    unit: v.unit || null,
    storageLocation: v.storageLocation || null,
    barcode: v.barcode || null,
    description: v.description || null,
    imagePath: v.image,
  };
}

/** Partial update payload. Deliberately never includes `stockQuantity` —
 * the backend blocks editing it via PUT (it must go through the
 * stock-adjust endpoint so StockHistory stays accurate). The medicines
 * store's `update()` action detects a quantity change in the patch and
 * issues a separate stock-adjust call for it, so nothing is silently
 * dropped from the user's perspective. */
export function toBackendUpdatePayload(
  patch: Partial<MedicineFieldSet>,
  categories: CategoryRef[],
): Record<string, unknown> {
  const out: Record<string, unknown> = {};

  if (patch.name !== undefined) out.medicineName = patch.name;
  if (patch.genericName !== undefined) out.genericName = patch.genericName || null;
  if (patch.brandName !== undefined) out.brandName = patch.brandName || null;
  if (patch.company !== undefined) out.company = patch.company || null;
  if (patch.manufacturer !== undefined) out.manufacturer = patch.manufacturer || null;
  if (patch.category !== undefined) out.categoryId = resolveCategoryId(patch.category, categories);
  if (patch.supplierId !== undefined) out.supplierId = patch.supplierId;
  if (patch.batchNumber !== undefined) out.batchNumber = patch.batchNumber || null;
  if (patch.mfgDate !== undefined) out.manufacturingDate = patch.mfgDate || null;
  if (patch.expiryDate !== undefined) out.expiryDate = patch.expiryDate;
  if (patch.purchasePrice !== undefined) out.purchasePrice = patch.purchasePrice;
  if (patch.sellingPrice !== undefined) out.sellingPrice = patch.sellingPrice;
  if (patch.minStockLevel !== undefined) out.minimumStock = patch.minStockLevel;
  if (patch.unit !== undefined) out.unit = patch.unit || null;
  if (patch.storageLocation !== undefined) out.storageLocation = patch.storageLocation || null;
  if (patch.barcode !== undefined) out.barcode = patch.barcode || null;
  if (patch.description !== undefined) out.description = patch.description || null;
  if (patch.image !== undefined) out.imagePath = patch.image;

  return out;
}
