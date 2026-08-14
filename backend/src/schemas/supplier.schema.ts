import { z } from "zod";

export const createSupplierSchema = z.object({
  body: z.object({
    supplierName: z.string().min(1, "Supplier name is required"),
    company: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    email: z.string().email("Invalid email").optional().nullable().or(z.literal("")),
    address: z.string().optional().nullable(),
    notes: z.string().optional().nullable(),
  }),
});

export const updateSupplierSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: createSupplierSchema.shape.body.partial(),
});

export const supplierIdParamSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
});

export type CreateSupplierInput = z.infer<typeof createSupplierSchema>["body"];
export type UpdateSupplierInput = z.infer<typeof updateSupplierSchema>["body"];
