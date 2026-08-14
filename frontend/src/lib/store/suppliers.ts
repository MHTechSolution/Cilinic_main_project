import { create } from "zustand";
import type { Supplier } from "../types";
import * as suppliersApi from "../api/suppliers";
import { toBackendSupplierPayload, toFrontendSupplier } from "../adapters/supplier.adapter";
import { ApiError } from "../api/client";
import { toast } from "sonner";

interface SupplierStore {
  suppliers: Supplier[];
  isLoading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  add: (s: Omit<Supplier, "id" | "createdAt">) => Promise<void>;
  update: (id: string, patch: Partial<Supplier>) => Promise<void>;
  remove: (id: string) => Promise<void>;
  getById: (id: string) => Supplier | undefined;
}

function errorMessage(err: unknown, fallback: string): string {
  return err instanceof ApiError ? err.message : fallback;
}

export const useSupplierStore = create<SupplierStore>()((set, get) => ({
  suppliers: [],
  isLoading: false,
  error: null,

  fetchAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await suppliersApi.listSuppliers();
      set({ suppliers: data.map(toFrontendSupplier), isLoading: false });
    } catch (err) {
      const message = errorMessage(err, "Failed to load suppliers");
      set({ isLoading: false, error: message });
      toast.error(message);
    }
  },

  add: async (s) => {
    try {
      const created = await suppliersApi.createSupplier(toBackendSupplierPayload(s));
      set((st) => ({ suppliers: [toFrontendSupplier(created), ...st.suppliers] }));
      toast.success("Supplier added");
    } catch (err) {
      toast.error(errorMessage(err, "Failed to add supplier"));
    }
  },

  update: async (id, patch) => {
    const previous = get().suppliers;
    set((st) => ({ suppliers: st.suppliers.map((x) => (x.id === id ? { ...x, ...patch } : x)) })); // optimistic
    try {
      const current = get().suppliers.find((x) => x.id === id);
      const merged = { ...current, ...patch } as Supplier;
      const updated = await suppliersApi.updateSupplier(id, toBackendSupplierPayload(merged));
      set((st) => ({ suppliers: st.suppliers.map((x) => (x.id === id ? toFrontendSupplier(updated) : x)) }));
      toast.success("Supplier updated");
    } catch (err) {
      set({ suppliers: previous }); // rollback
      toast.error(errorMessage(err, "Failed to update supplier"));
    }
  },

  remove: async (id) => {
    const previous = get().suppliers;
    set((st) => ({ suppliers: st.suppliers.filter((x) => x.id !== id) })); // optimistic
    try {
      await suppliersApi.deleteSupplier(id);
      toast.success("Supplier deleted");
    } catch (err) {
      set({ suppliers: previous }); // rollback
      toast.error(errorMessage(err, "Failed to delete supplier"));
    }
  },

  getById: (id) => get().suppliers.find((s) => s.id === id),
}));
