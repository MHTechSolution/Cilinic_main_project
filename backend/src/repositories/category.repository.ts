import { prisma } from "../database/prisma";
import type { CreateCategoryInput, UpdateCategoryInput } from "../schemas/category.schema";

export const categoryRepository = {
  findAll() {
    return prisma.category.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { medicines: true } } },
    });
  },

  findById(id: string) {
    return prisma.category.findUnique({ where: { id } });
  },

  findByName(name: string) {
    return prisma.category.findUnique({ where: { name } });
  },

  create(data: CreateCategoryInput) {
    return prisma.category.create({
      data: { name: data.name, description: data.description ?? null },
    });
  },

  update(id: string, data: UpdateCategoryInput) {
    return prisma.category.update({ where: { id }, data });
  },

  delete(id: string) {
    return prisma.category.delete({ where: { id } });
  },

  countMedicines(id: string) {
    return prisma.medicine.count({ where: { categoryId: id } });
  },
};
