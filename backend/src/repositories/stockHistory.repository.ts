import { prisma } from "../database/prisma";
import type { StockReason } from "../types";

export const stockHistoryRepository = {
  create(data: { medicineId: string; delta: number; reason: StockReason; note?: string }) {
    return prisma.stockHistory.create({
      data: {
        medicineId: data.medicineId,
        changeType: data.delta >= 0 ? "increase" : "decrease",
        quantity: data.delta,
        reason: data.reason,
        note: data.note ?? null,
      },
    });
  },

  findByMedicine(medicineId: string) {
    return prisma.stockHistory.findMany({
      where: { medicineId },
      orderBy: { createdAt: "desc" },
    });
  },

  findRecent(limit = 10) {
    return prisma.stockHistory.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
      include: { medicine: { select: { medicineName: true, medicineCode: true } } },
    });
  },
};
