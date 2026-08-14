import { prisma } from "../database/prisma";
import type { CreateSupplierInput, UpdateSupplierInput } from "../schemas/supplier.schema";

export const supplierRepository = {
  findAll() {
    return prisma.supplier.findMany({
      orderBy: { supplierName: "asc" },
      include: { _count: { select: { medicines: true } } },
    });
  },

  findById(id: string) {
    return prisma.supplier.findUnique({ where: { id } });
  },

  create(data: CreateSupplierInput) {
    return prisma.supplier.create({
      data: {
        supplierName: data.supplierName,
        company: data.company ?? null,
        phone: data.phone ?? null,
        email: data.email || null,
        address: data.address ?? null,
        notes: data.notes ?? null,
      },
    });
  },

  update(id: string, data: UpdateSupplierInput) {
    return prisma.supplier.update({ where: { id }, data });
  },

  delete(id: string) {
    return prisma.supplier.delete({ where: { id } });
  },

  countMedicines(id: string) {
    return prisma.medicine.count({ where: { supplierId: id } });
  },
};
