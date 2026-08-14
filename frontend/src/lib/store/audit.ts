import { create } from "zustand";
import type { AuditAction, AuditEntity, AuditEntry } from "../types";
import * as auditApi from "../api/auditLogs";
import { toFrontendAuditEntry } from "../adapters/audit.adapter";

interface AuditStore {
  entries: AuditEntry[];
  isLoading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  /** Kept for API compatibility with the old mock store. The backend now
   * writes an AuditLog row automatically for every action (see the
   * medicines/categories/suppliers/settings/auth services), so nothing in
   * this app needs to call this manually anymore — it's a no-op that just
   * mirrors the entry into local state in case anything still calls it. */
  log: (a: {
    actor?: string;
    action: AuditAction;
    entity: AuditEntity;
    entityId: string;
    entityName: string;
    meta?: Record<string, unknown>;
  }) => void;
  clear: () => void;
}

export const useAuditStore = create<AuditStore>()((set) => ({
  entries: [],
  isLoading: false,
  error: null,

  fetchAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await auditApi.listAuditLogs(300);
      set({ entries: data.map(toFrontendAuditEntry), isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: err instanceof Error ? err.message : "Failed to load audit log" });
    }
  },

  log: (a) =>
    set((s) => ({
      entries: [
        {
          id: `local_${Date.now()}`,
          actor: a.actor ?? "Clinic Manager",
          action: a.action,
          entity: a.entity,
          entityId: a.entityId,
          entityName: a.entityName,
          timestamp: new Date().toISOString(),
          meta: a.meta,
        },
        ...s.entries,
      ].slice(0, 500),
    })),

  clear: () => set({ entries: [] }),
}));
