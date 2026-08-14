import type { Supplier } from "@/lib/types";
import type { BackendSupplier } from "@/lib/api/suppliers";

export function toFrontendSupplier(dto: BackendSupplier): Supplier {
  return {
    id: dto.id,
    name: dto.supplierName,
    company: dto.company ?? "",
    phone: dto.phone ?? "",
    email: dto.email ?? "",
    address: dto.address ?? "",
    notes: dto.notes ?? "",
    createdAt: dto.createdAt,
  };
}

export function toBackendSupplierPayload(v: {
  name: string;
  company: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}): Record<string, unknown> {
  return {
    supplierName: v.name,
    company: v.company || null,
    phone: v.phone || null,
    email: v.email || null,
    address: v.address || null,
    notes: v.notes || null,
  };
}
