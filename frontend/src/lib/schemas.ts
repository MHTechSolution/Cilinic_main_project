import { z } from "zod";

export const medicineSchema = z.object({
  name: z.string().min(1, "Medicine name is required"),
  genericName: z.string().min(1, "Generic name is required"),
  brandName: z.string().min(1, "Brand name is required"),
  company: z.string().min(1, "Company is required"),
  manufacturer: z.string().min(1, "Manufacturer is required"),
  category: z.string().min(1, "Category is required"),
  batchNumber: z.string().min(1, "Batch number is required"),
  mfgDate: z.string().min(1, "Manufacturing date is required"),
  expiryDate: z.string().min(1, "Expiry date is required"),
  purchasePrice: z.coerce.number().min(0, "Must be ≥ 0"),
  sellingPrice: z.coerce.number().min(0, "Must be ≥ 0"),
  quantity: z.coerce.number().int().min(0, "Must be ≥ 0"),
  minStockLevel: z.coerce.number().int().min(0, "Must be ≥ 0"),
  unit: z.string().min(1, "Unit is required"),
  storageLocation: z.string().min(1, "Storage location is required"),
  supplierId: z.string().nullable(),
  barcode: z.string(),
  description: z.string(),
  image: z.string().nullable(),
});

export type MedicineFormValues = z.infer<typeof medicineSchema>;

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
});
export type CategoryFormValues = z.infer<typeof categorySchema>;

export const supplierSchema = z.object({
  name: z.string().min(1, "Name is required"),
  company: z.string().min(1, "Company is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().email("Invalid email"),
  address: z.string().min(1, "Address is required"),
  notes: z.string(),
});
export type SupplierFormValues = z.infer<typeof supplierSchema>;

export const stockAdjustSchema = z.object({
  delta: z.coerce.number().int().refine((v) => v !== 0, "Cannot be zero"),
  reason: z.enum(["Purchased", "Sold", "Expired", "Damaged", "Correction", "Other"]),
  note: z.string().optional(),
});
export type StockAdjustValues = z.infer<typeof stockAdjustSchema>;

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(4, "Too short"),
});
export type LoginValues = z.infer<typeof loginSchema>;

export const settingsSchema = z.object({
  clinicName: z.string().min(1, "Required"),
  logo: z.string().nullable(),
  managerName: z.string().min(1, "Required"),
  phone: z.string().min(1, "Required"),
  email: z.string().email("Invalid email"),
  address: z.string().min(1, "Required"),
  theme: z.enum(["light", "dark", "system"]),
  language: z.string().min(1, "Required"),
});
export type SettingsFormValues = z.infer<typeof settingsSchema>;
