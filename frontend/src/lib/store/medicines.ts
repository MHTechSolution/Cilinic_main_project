import { create } from "zustand";
import type { Medicine, StockReason } from "../types";
import * as medicinesApi from "../api/medicines";
import {
  MedicineFieldSet,
  toBackendCreatePayload,
  toBackendUpdatePayload,
  toFrontendMedicine,
  toFrontendStockEntry,
} from "../adapters/medicine.adapter";
import { useCategoryStore } from "./categories";
import { ApiError } from "../api/client";
import { toast } from "sonner";

interface MedicineStore {
  medicines: Medicine[];
  isLoading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  add: (m: Omit<Medicine, "id" | "status" | "stockHistory" | "createdAt" | "updatedAt">) => Promise<Medicine>;
  update: (id: string, patch: Partial<Medicine>) => Promise<void>;
  archive: (id: string) => Promise<void>;
  restore: (id: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
  adjustStock: (id: string, delta: number, reason: StockReason, note?: string) => Promise<void>;
  getById: (id: string) => Medicine | undefined;
}

function errorMessage(err: unknown, fallback: string): string {
  return err instanceof ApiError ? err.message : fallback;
}

function categoryRefs() {
  return useCategoryStore.getState().categories.map((c) => ({ id: c.id, name: c.name }));
}

export const useMedicineStore = create<MedicineStore>()((set, get) => ({
  medicines: [],
  isLoading: false,
  error: null,

  fetchAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const list = await medicinesApi.listMedicines("all");
      const base = list.map((dto) => toFrontendMedicine(dto));
      set({ medicines: base, isLoading: false });

      // Stock history isn't included in the list response (it's its own
      // table). Fill it in per medicine in the background — Dashboard and
      // Reports charts aggregate it across every medicine, and the detail
      // page's "Stock History" panel reads it straight off the medicine
      // object, so this keeps both working with zero route/component
      // changes. Fine at clinic scale (tens–low thousands of items) on a
      // local backend.
      const histories = await Promise.all(
        list.map((dto) =>
          medicinesApi
            .listStockHistory(dto.id)
            .then((entries) => ({ id: dto.id, entries: entries.map(toFrontendStockEntry) }))
            .catch(() => ({ id: dto.id, entries: [] as Medicine["stockHistory"] })),
        ),
      );
      const historyMap = new Map(histories.map((h) => [h.id, h.entries]));
      set((s) => ({
        medicines: s.medicines.map((m) => ({ ...m, stockHistory: historyMap.get(m.id) ?? m.stockHistory })),
      }));
    } catch (err) {
      const message = errorMessage(err, "Failed to load medicines");
      set({ isLoading: false, error: message });
      toast.error(message);
    }
  },

  add: async (m) => {
    const fieldSet: MedicineFieldSet = m as unknown as MedicineFieldSet;
    try {
      const created = await medicinesApi.createMedicine(toBackendCreatePayload(fieldSet, categoryRefs()));
      const history = await medicinesApi
        .listStockHistory(created.id)
        .then((entries) => entries.map(toFrontendStockEntry))
        .catch(() => []);
      const frontendMedicine = toFrontendMedicine(created, history);
      set((s) => ({ medicines: [frontendMedicine, ...s.medicines] }));
      return frontendMedicine;
    } catch (err) {
      toast.error(errorMessage(err, "Failed to add medicine"));
      throw err;
    }
  },

  update: async (id, patch) => {
    const previous = get().medicines;
    const existing = previous.find((m) => m.id === id);
    if (!existing) return;

    // Optimistic update (excluding quantity — that's reconciled below via
    // whatever the server actually applies).
    set((s) => ({
      medicines: s.medicines.map((m) => (m.id === id ? { ...m, ...patch, updatedAt: new Date().toISOString() } : m)),
    }));

    try {
      const fieldPatch = patch as unknown as Partial<MedicineFieldSet>;
      const payload = toBackendUpdatePayload(fieldPatch, categoryRefs());

      let latest = existing;
      if (Object.keys(payload).length > 0) {
        const updatedDto = await medicinesApi.updateMedicine(id, payload);
        latest = toFrontendMedicine(updatedDto, existing.stockHistory);
      }

      // The backend blocks editing stockQuantity directly (all stock
      // changes must go through stock-adjust so StockHistory stays
      // accurate) — but the form still has a "Quantity in Stock" field in
      // both create and edit mode. Rather than silently dropping an edit
      // made there, route any change through stock-adjust automatically.
      if (patch.quantity !== undefined && patch.quantity !== existing.quantity) {
        const delta = patch.quantity - existing.quantity;
        const adjustedDto = await medicinesApi.adjustStock(id, delta, "Correction", "Adjusted via Edit Medicine form");
        const history = await medicinesApi
          .listStockHistory(id)
          .then((entries) => entries.map(toFrontendStockEntry))
          .catch(() => latest.stockHistory);
        latest = toFrontendMedicine(adjustedDto, history);
      }

      set((s) => ({ medicines: s.medicines.map((m) => (m.id === id ? latest : m)) }));
      toast.success("Medicine updated");
    } catch (err) {
      set({ medicines: previous }); // rollback
      toast.error(errorMessage(err, "Failed to update medicine"));
    }
  },

  archive: async (id) => {
    const previous = get().medicines;
    const existing = previous.find((m) => m.id === id);
    set((s) => ({ medicines: s.medicines.map((m) => (m.id === id ? { ...m, status: "archived" as const } : m)) }));
    try {
      await medicinesApi.archiveMedicine(id);
      toast.success(existing ? `${existing.name} archived` : "Medicine archived");
    } catch (err) {
      set({ medicines: previous });
      toast.error(errorMessage(err, "Failed to archive medicine"));
    }
  },

  restore: async (id) => {
    const previous = get().medicines;
    const existing = previous.find((m) => m.id === id);
    set((s) => ({ medicines: s.medicines.map((m) => (m.id === id ? { ...m, status: "active" as const } : m)) }));
    try {
      await medicinesApi.restoreMedicine(id);
      toast.success(existing ? `${existing.name} restored` : "Medicine restored");
    } catch (err) {
      set({ medicines: previous });
      toast.error(errorMessage(err, "Failed to restore medicine"));
    }
  },

  remove: async (id) => {
    const previous = get().medicines;
    const existing = previous.find((m) => m.id === id);
    set((s) => ({ medicines: s.medicines.filter((m) => m.id !== id) }));
    try {
      await medicinesApi.deleteMedicine(id);
      toast.success(existing ? `${existing.name} deleted` : "Medicine deleted");
    } catch (err) {
      set({ medicines: previous });
      toast.error(errorMessage(err, "Failed to delete medicine — only archived medicines can be permanently deleted"));
    }
  },

  adjustStock: async (id, delta, reason, note) => {
    const previous = get().medicines;
    const existing = previous.find((m) => m.id === id);
    if (!existing) return;

    set((s) => ({
      medicines: s.medicines.map((m) =>
        m.id === id
          ? {
              ...m,
              quantity: Math.max(0, m.quantity + delta),
              stockHistory: [
                { id: `pending_${Date.now()}`, date: new Date().toISOString(), delta, reason, note },
                ...m.stockHistory,
              ],
            }
          : m,
      ),
    }));

    try {
      const updatedDto = await medicinesApi.adjustStock(id, delta, reason, note);
      const history = await medicinesApi
        .listStockHistory(id)
        .then((entries) => entries.map(toFrontendStockEntry))
        .catch(() => existing.stockHistory);
      set((s) => ({ medicines: s.medicines.map((m) => (m.id === id ? toFrontendMedicine(updatedDto, history) : m)) }));
      toast.success(`Stock ${delta > 0 ? "increased" : "decreased"} by ${Math.abs(delta)}`);
    } catch (err) {
      set({ medicines: previous });
      toast.error(errorMessage(err, "Failed to adjust stock"));
    }
  },

  getById: (id) => get().medicines.find((m) => m.id === id),
}));
