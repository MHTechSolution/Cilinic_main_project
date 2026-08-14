import { categoryRepository } from "../repositories/category.repository";
import { auditLogService } from "./auditLog.service";
import { ApiError } from "../utils/ApiError";
import type { AuthenticatedUser } from "../types";
import type { CreateCategoryInput, UpdateCategoryInput } from "../schemas/category.schema";

export const categoryService = {
  list() {
    return categoryRepository.findAll();
  },

  async getById(id: string) {
    const category = await categoryRepository.findById(id);
    if (!category) throw ApiError.notFound("Category not found");
    return category;
  },

  async create(actor: AuthenticatedUser, input: CreateCategoryInput) {
    const existing = await categoryRepository.findByName(input.name);
    if (existing) throw ApiError.conflict("A category with this name already exists");

    const category = await categoryRepository.create(input);
    await auditLogService.record(actor, "create", "category", category.id, { name: category.name });
    return category;
  },

  async update(actor: AuthenticatedUser, id: string, input: UpdateCategoryInput) {
    await this.getById(id);
    const category = await categoryRepository.update(id, input);
    await auditLogService.record(actor, "update", "category", id, { changes: input });
    return category;
  },

  async remove(actor: AuthenticatedUser, id: string) {
    const category = await this.getById(id);
    const medicineCount = await categoryRepository.countMedicines(id);
    if (medicineCount > 0) {
      throw ApiError.conflict(
        `Cannot delete category "${category.name}": ${medicineCount} medicine(s) still reference it. Reassign or archive them first.`,
      );
    }
    await categoryRepository.delete(id);
    await auditLogService.record(actor, "delete", "category", id, { name: category.name });
  },
};
