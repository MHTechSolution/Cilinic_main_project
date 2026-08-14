import { Prisma } from "@prisma/client";
import { prisma } from "../database/prisma";
import type { ListMedicinesQuery } from "../schemas/medicine.schema";

const includeRelations = {
  category: true,
  supplier: true,
} satisfies Prisma.MedicineInclude;

export const medicineRepository = {
  async findLastCode(): Promise<string | null> {
    const last = await prisma.medicine.findFirst({
      orderBy: { medicineCode: "desc" },
      select: { medicineCode: true },
    });
    return last?.medicineCode ?? null;
  },

  findById(id: string) {
    return prisma.medicine.findUnique({ where: { id }, include: includeRelations });
  },

  findByBarcode(barcode: string) {
    return prisma.medicine.findFirst({ where: { barcode } });
  },

  async findMany(query: ListMedicinesQuery) {
    const { page, limit, search, status, categoryId, supplierId, lowStock, sortBy, sortOrder } = query;

    const where: Prisma.MedicineWhereInput = {};

    if (status !== "all") where.status = status;
    if (categoryId) where.categoryId = categoryId;
    if (supplierId) where.supplierId = supplierId;

    if (search) {
      where.OR = [
        { medicineName: { contains: search } },
        { genericName: { contains: search } },
        { brandName: { contains: search } },
        { medicineCode: { contains: search } },
        { barcode: { contains: search } },
        { batchNumber: { contains: search } },
      ];
    }

    // lowStock cannot be expressed as a simple column comparison in a
    // portable way across Postgres/SQLite via Prisma, so we filter in JS
    // after fetching the status-and-search-scoped set. For typical clinic
    // inventory sizes (hundreds to a few thousand rows) this is fast and
    // keeps the query 100% database-agnostic.
    if (lowStock) {
      const all = await prisma.medicine.findMany({ where, include: includeRelations });
      const filtered = all.filter((m) => m.stockQuantity < m.minimumStock);
      const total = filtered.length;
      const start = (page - 1) * limit;
      const sorted = sortMedicines(filtered, sortBy, sortOrder);
      return { items: sorted.slice(start, start + limit), total };
    }

    const [items, total] = await Promise.all([
      prisma.medicine.findMany({
        where,
        include: includeRelations,
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.medicine.count({ where }),
    ]);

    return { items, total };
  },

  create(data: Prisma.MedicineCreateInput) {
    return prisma.medicine.create({ data, include: includeRelations });
  },

  update(id: string, data: Prisma.MedicineUpdateInput) {
    return prisma.medicine.update({ where: { id }, data, include: includeRelations });
  },

  setStatus(id: string, status: "active" | "archived") {
    return prisma.medicine.update({ where: { id }, data: { status }, include: includeRelations });
  },

  adjustStock(id: string, newQuantity: number) {
    return prisma.medicine.update({
      where: { id },
      data: { stockQuantity: newQuantity },
      include: includeRelations,
    });
  },

  delete(id: string) {
    return prisma.medicine.delete({ where: { id } });
  },

  countAll() {
    return prisma.medicine.count();
  },

  countByStatus(status: "active" | "archived") {
    return prisma.medicine.count({ where: { status } });
  },

  findAllActive() {
    return prisma.medicine.findMany({ where: { status: "active" }, include: includeRelations });
  },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function sortMedicines(items: any[], sortBy: string, sortOrder: "asc" | "desc") {
  const sorted = [...items].sort((a, b) => {
    const av = a[sortBy];
    const bv = b[sortBy];
    if (av < bv) return sortOrder === "asc" ? -1 : 1;
    if (av > bv) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });
  return sorted;
}
