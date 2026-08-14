import { prisma } from "../database/prisma";
import { medicineRepository } from "../repositories/medicine.repository";
import { stockHistoryRepository } from "../repositories/stockHistory.repository";
import { auditLogService } from "./auditLog.service";
import { ApiError } from "../utils/ApiError";
import { nextMedicineCode } from "../utils/codeGenerator";
import { getExpiryStatus, getStockStatus } from "../utils/expiry";
import { env } from "../config/env";
import type { AuthenticatedUser } from "../types";
import type {
  CreateMedicineInput,
  ListMedicinesQuery,
  StockAdjustInput,
  UpdateMedicineInput,
} from "../schemas/medicine.schema";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function withComputedStatus(medicine: any) {
  return {
    ...medicine,
    expiryStatus: getExpiryStatus(new Date(medicine.expiryDate), env.EXPIRY_WARNING_DAYS),
    stockStatus: getStockStatus(medicine.stockQuantity, medicine.minimumStock),
  };
}

export const medicineService = {
  async list(query: ListMedicinesQuery) {
    const { items, total } = await medicineRepository.findMany(query);
    return {
      items: items.map(withComputedStatus),
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.max(1, Math.ceil(total / query.limit)),
    };
  },

  async getById(id: string) {
    const medicine = await medicineRepository.findById(id);
    if (!medicine) throw ApiError.notFound("Medicine not found");
    return withComputedStatus(medicine);
  },

  async create(actor: AuthenticatedUser, input: CreateMedicineInput) {
    const created = await prisma.$transaction(async (tx) => {
      const lastCode = await tx.medicine.findFirst({
        orderBy: { medicineCode: "desc" },
        select: { medicineCode: true },
      });
      const medicineCode = nextMedicineCode(lastCode?.medicineCode ?? null);

      const medicine = await tx.medicine.create({
        data: {
          medicineCode,
          medicineName: input.medicineName,
          genericName: input.genericName ?? null,
          brandName: input.brandName ?? null,
          manufacturer: input.manufacturer ?? null,
          company: input.company ?? null,
          categoryId: input.categoryId ?? null,
          supplierId: input.supplierId ?? null,
          batchNumber: input.batchNumber ?? null,
          manufacturingDate: input.manufacturingDate ? new Date(input.manufacturingDate) : null,
          expiryDate: new Date(input.expiryDate),
          purchasePrice: input.purchasePrice ?? 0,
          sellingPrice: input.sellingPrice ?? 0,
          stockQuantity: input.stockQuantity ?? 0,
          minimumStock: input.minimumStock ?? 0,
          unit: input.unit ?? null,
          storageLocation: input.storageLocation ?? null,
          barcode: input.barcode ?? null,
          description: input.description ?? null,
          imagePath: input.imagePath ?? null,
        },
        include: { category: true, supplier: true },
      });

      if (medicine.stockQuantity > 0) {
        await tx.stockHistory.create({
          data: {
            medicineId: medicine.id,
            changeType: "increase",
            quantity: medicine.stockQuantity,
            reason: "Purchased",
            note: "Initial stock on creation",
          },
        });
      }

      return medicine;
    });

    await auditLogService.record(actor, "create", "medicine", created.id, {
      medicineCode: created.medicineCode,
      medicineName: created.medicineName,
    });

    return withComputedStatus(created);
  },

  async update(actor: AuthenticatedUser, id: string, input: UpdateMedicineInput) {
    await this.assertExists(id);

    const medicine = await medicineRepository.update(id, {
      ...(input.medicineName !== undefined && { medicineName: input.medicineName }),
      ...(input.genericName !== undefined && { genericName: input.genericName }),
      ...(input.brandName !== undefined && { brandName: input.brandName }),
      ...(input.manufacturer !== undefined && { manufacturer: input.manufacturer }),
      ...(input.company !== undefined && { company: input.company }),
      ...(input.categoryId !== undefined && {
        category: input.categoryId ? { connect: { id: input.categoryId } } : { disconnect: true },
      }),
      ...(input.supplierId !== undefined && {
        supplier: input.supplierId ? { connect: { id: input.supplierId } } : { disconnect: true },
      }),
      ...(input.batchNumber !== undefined && { batchNumber: input.batchNumber }),
      ...(input.manufacturingDate !== undefined && {
        manufacturingDate: input.manufacturingDate ? new Date(input.manufacturingDate) : null,
      }),
      ...(input.expiryDate !== undefined && { expiryDate: new Date(input.expiryDate) }),
      ...(input.purchasePrice !== undefined && { purchasePrice: input.purchasePrice }),
      ...(input.sellingPrice !== undefined && { sellingPrice: input.sellingPrice }),
      ...(input.minimumStock !== undefined && { minimumStock: input.minimumStock }),
      ...(input.unit !== undefined && { unit: input.unit }),
      ...(input.storageLocation !== undefined && { storageLocation: input.storageLocation }),
      ...(input.barcode !== undefined && { barcode: input.barcode }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.imagePath !== undefined && { imagePath: input.imagePath }),
      // Note: stockQuantity is intentionally NOT editable via a plain update.
      // All stock changes must go through adjustStock() so a StockHistory
      // entry is always created — this keeps the audit trail trustworthy.
    });

    await auditLogService.record(actor, "update", "medicine", id, { changes: input });
    return withComputedStatus(medicine);
  },

  async archive(actor: AuthenticatedUser, id: string) {
    const existing = await this.assertExists(id);
    if (existing.status === "archived") throw ApiError.badRequest("Medicine is already archived");

    const medicine = await medicineRepository.setStatus(id, "archived");
    await auditLogService.record(actor, "archive", "medicine", id, { medicineName: existing.medicineName });
    return withComputedStatus(medicine);
  },

  async restore(actor: AuthenticatedUser, id: string) {
    const existing = await this.assertExists(id);
    if (existing.status === "active") throw ApiError.badRequest("Medicine is already active");

    const medicine = await medicineRepository.setStatus(id, "active");
    await auditLogService.record(actor, "restore", "medicine", id, { medicineName: existing.medicineName });
    return withComputedStatus(medicine);
  },

  /**
   * Permanent delete is only allowed for medicines that have already been
   * archived. This is a deliberate safety rail: nothing in active use can
   * be permanently removed without first being taken out of circulation.
   */
  async remove(actor: AuthenticatedUser, id: string) {
    const existing = await this.assertExists(id);
    if (existing.status !== "archived") {
      throw ApiError.badRequest("Only archived medicines can be permanently deleted. Archive it first.");
    }

    await medicineRepository.delete(id);
    await auditLogService.record(actor, "delete", "medicine", id, { medicineName: existing.medicineName });
  },

  async adjustStock(actor: AuthenticatedUser, id: string, input: StockAdjustInput) {
    const existing = await this.assertExists(id);

    const newQuantity = existing.stockQuantity + input.delta;
    if (newQuantity < 0) {
      throw ApiError.badRequest(
        `Cannot reduce stock by ${Math.abs(input.delta)}: only ${existing.stockQuantity} unit(s) currently in stock.`,
      );
    }

    const [medicine] = await prisma.$transaction([
      prisma.medicine.update({
        where: { id },
        data: { stockQuantity: newQuantity },
        include: { category: true, supplier: true },
      }),
      prisma.stockHistory.create({
        data: {
          medicineId: id,
          changeType: input.delta >= 0 ? "increase" : "decrease",
          quantity: input.delta,
          reason: input.reason,
          note: input.note ?? null,
        },
      }),
    ]);

    await auditLogService.record(actor, "stock_adjust", "medicine", id, {
      delta: input.delta,
      reason: input.reason,
      note: input.note,
      newQuantity,
    });

    return withComputedStatus(medicine);
  },

  getStockHistory(id: string) {
    return stockHistoryRepository.findByMedicine(id);
  },

  async attachImage(actor: AuthenticatedUser, id: string, imagePath: string) {
    await this.assertExists(id);
    const medicine = await medicineRepository.update(id, { imagePath });
    await auditLogService.record(actor, "update", "medicine", id, { imagePath });
    return withComputedStatus(medicine);
  },

  async assertExists(id: string) {
    const medicine = await medicineRepository.findById(id);
    if (!medicine) throw ApiError.notFound("Medicine not found");
    return medicine;
  },
};
