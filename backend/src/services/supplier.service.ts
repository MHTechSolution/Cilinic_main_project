import { supplierRepository } from "../repositories/supplier.repository";
import { auditLogService } from "./auditLog.service";
import { ApiError } from "../utils/ApiError";
import type { AuthenticatedUser } from "../types";
import type { CreateSupplierInput, UpdateSupplierInput } from "../schemas/supplier.schema";

export const supplierService = {
  list() {
    return supplierRepository.findAll();
  },

  async getById(id: string) {
    const supplier = await supplierRepository.findById(id);
    if (!supplier) throw ApiError.notFound("Supplier not found");
    return supplier;
  },

  async create(actor: AuthenticatedUser, input: CreateSupplierInput) {
    const supplier = await supplierRepository.create(input);
    await auditLogService.record(actor, "create", "supplier", supplier.id, { name: supplier.supplierName });
    return supplier;
  },

  async update(actor: AuthenticatedUser, id: string, input: UpdateSupplierInput) {
    await this.getById(id);
    const supplier = await supplierRepository.update(id, input);
    await auditLogService.record(actor, "update", "supplier", id, { changes: input });
    return supplier;
  },

  async remove(actor: AuthenticatedUser, id: string) {
    const supplier = await this.getById(id);
    const medicineCount = await supplierRepository.countMedicines(id);
    if (medicineCount > 0) {
      throw ApiError.conflict(
        `Cannot delete supplier "${supplier.supplierName}": ${medicineCount} medicine(s) still reference it. Reassign them first.`,
      );
    }
    await supplierRepository.delete(id);
    await auditLogService.record(actor, "delete", "supplier", id, { name: supplier.supplierName });
  },
};
