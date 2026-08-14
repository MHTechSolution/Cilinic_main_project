import { create } from "zustand";
import type { Category } from "../types";
import * as categoriesApi from "../api/categories";
import { toFrontendCategory } from "../adapters/category.adapter";
import { ApiError } from "../api/client";
import { toast } from "sonner";

interface CategoryStore {
  categories: Category[];
  isLoading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  add: (name: string, description?: string) => Promise<void>;
  update: (id: string, patch: Partial<Category>) => Promise<void>;
  remove: (id: string) => Promise<void>;
}

function errorMessage(err: unknown, fallback: string): string {
  return err instanceof ApiError ? err.message : fallback;
}

export const useCategoryStore = create<CategoryStore>()((set, get) => ({
  categories: [],
  isLoading: false,
  error: null,

  fetchAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await categoriesApi.listCategories();
      set({ categories: data.map(toFrontendCategory), isLoading: false });
    } catch (err) {
      const message = errorMessage(err, "Failed to load categories");
      set({ isLoading: false, error: message });
      toast.error(message);
    }
  },

  add: async (name, description) => {
    try {
      const created = await categoriesApi.createCategory({ name, description: description || null });
      set((s) => ({ categories: [toFrontendCategory(created), ...s.categories] }));
      toast.success("Category added");
    } catch (err) {
      toast.error(errorMessage(err, "Failed to add category"));
    }
  },

  update: async (id, patch) => {
    const previous = get().categories;
    // Optimistic update
    set((s) => ({ categories: s.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)) }));
    try {
      const updated = await categoriesApi.updateCategory(id, {
        name: patch.name,
        description: patch.description ?? null,
      });
      set((s) => ({ categories: s.categories.map((c) => (c.id === id ? toFrontendCategory(updated) : c)) }));
      toast.success("Category updated");
    } catch (err) {
      set({ categories: previous }); // rollback
      toast.error(errorMessage(err, "Failed to update category"));
    }
  },

  remove: async (id) => {
    const previous = get().categories;
    set((s) => ({ categories: s.categories.filter((c) => c.id !== id) })); // optimistic
    try {
      await categoriesApi.deleteCategory(id);
      toast.success("Category deleted");
    } catch (err) {
      set({ categories: previous }); // rollback
      toast.error(errorMessage(err, "Failed to delete category"));
    }
  },
}));
