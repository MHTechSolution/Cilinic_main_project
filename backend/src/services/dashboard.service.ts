import { prisma } from "../database/prisma";
import { medicineRepository } from "../repositories/medicine.repository";
import { stockHistoryRepository } from "../repositories/stockHistory.repository";
import { auditLogService } from "./auditLog.service";
import { getExpiryStatus, getStockStatus } from "../utils/expiry";
import { env } from "../config/env";

export const dashboardService = {
  async getStats() {
    const [totalMedicines, activeMedicines, archivedMedicines, categoryCount, supplierCount, activeList] =
      await Promise.all([
        medicineRepository.countAll(),
        medicineRepository.countByStatus("active"),
        medicineRepository.countByStatus("archived"),
        prisma.category.count(),
        prisma.supplier.count(),
        medicineRepository.findAllActive(),
      ]);

    let lowStockCount = 0;
    let outOfStockCount = 0;
    let expiredCount = 0;
    let expiringSoonCount = 0;
    let totalStockValue = 0;
    let totalSellingValue = 0;

    for (const med of activeList) {
      const stockStatus = getStockStatus(med.stockQuantity, med.minimumStock);
      const expiryStatus = getExpiryStatus(new Date(med.expiryDate), env.EXPIRY_WARNING_DAYS);

      if (stockStatus === "Low Stock") lowStockCount += 1;
      if (stockStatus === "Out of Stock") outOfStockCount += 1;
      if (expiryStatus === "Expired") expiredCount += 1;
      if (expiryStatus === "Expiring Soon") expiringSoonCount += 1;

      totalStockValue += med.purchasePrice * med.stockQuantity;
      totalSellingValue += med.sellingPrice * med.stockQuantity;
    }

    const [recentStockMovements, recentAuditLogs] = await Promise.all([
      stockHistoryRepository.findRecent(10),
      auditLogService.recent(10),
    ]);

    return {
      medicines: {
        total: totalMedicines,
        active: activeMedicines,
        archived: archivedMedicines,
      },
      stock: {
        lowStockCount,
        outOfStockCount,
        totalStockValue: Math.round(totalStockValue * 100) / 100,
        totalSellingValue: Math.round(totalSellingValue * 100) / 100,
      },
      expiry: {
        expiredCount,
        expiringSoonCount,
        expiryWarningDays: env.EXPIRY_WARNING_DAYS,
      },
      catalog: {
        categoryCount,
        supplierCount,
      },
      recentStockMovements,
      recentAuditLogs,
    };
  },
};
