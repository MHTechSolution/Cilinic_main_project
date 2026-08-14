import { z } from "zod";

const dateString = z
  .string()
  .min(1, "Date is required")
  .refine((v) => !Number.isNaN(Date.parse(v)), "Invalid date");

const optionalDateString = z
  .string()
  .optional()
  .nullable()
  .refine((v) => !v || !Number.isNaN(Date.parse(v)), "Invalid date");

const cuid = z.string().min(1);

export const createMedicineSchema = z.object({
  body: z.object({
    medicineName: z.string().min(1, "Medicine name is required"),
    genericName: z.string().optional().nullable(),
    brandName: z.string().optional().nullable(),
    manufacturer: z.string().optional().nullable(),
    company: z.string().optional().nullable(),
    categoryId: cuid.optional().nullable(),
    supplierId: cuid.optional().nullable(),
    batchNumber: z.string().optional().nullable(),
    manufacturingDate: optionalDateString,
    expiryDate: dateString,
    purchasePrice: z.coerce.number().min(0, "Must be >= 0").default(0),
    sellingPrice: z.coerce.number().min(0, "Must be >= 0").default(0),
    stockQuantity: z.coerce.number().int().min(0, "Must be >= 0").default(0),
    minimumStock: z.coerce.number().int().min(0, "Must be >= 0").default(0),
    unit: z.string().optional().nullable(),
    storageLocation: z.string().optional().nullable(),
    barcode: z.string().optional().nullable(),
    description: z.string().optional().nullable(),
    imagePath: z.string().optional().nullable(),
  }),
});

export const updateMedicineSchema = z.object({
  params: z.object({ id: cuid }),
  body: createMedicineSchema.shape.body.partial(),
});

export const medicineIdParamSchema = z.object({
  params: z.object({ id: cuid }),
});

export const listMedicinesQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(2000).default(20),
    search: z.string().optional(),
    status: z.enum(["active", "archived", "all"]).default("active"),
    categoryId: z.string().optional(),
    supplierId: z.string().optional(),
    lowStock: z.coerce.boolean().optional(),
    expiryStatus: z.enum(["Expired", "Expiring Soon", "Valid"]).optional(),
    sortBy: z
      .enum(["medicineName", "expiryDate", "stockQuantity", "createdAt", "medicineCode"])
      .default("createdAt"),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  }),
});

export const stockAdjustSchema = z.object({
  params: z.object({ id: cuid }),
  body: z.object({
    delta: z.coerce.number().int().refine((v) => v !== 0, "Delta cannot be zero"),
    reason: z.enum(["Purchased", "Sold", "Expired", "Damaged", "Correction", "Other"]),
    note: z.string().optional(),
  }),
});

export type CreateMedicineInput = z.infer<typeof createMedicineSchema>["body"];
export type UpdateMedicineInput = z.infer<typeof updateMedicineSchema>["body"];
export type ListMedicinesQuery = z.infer<typeof listMedicinesQuerySchema>["query"];
export type StockAdjustInput = z.infer<typeof stockAdjustSchema>["body"];
