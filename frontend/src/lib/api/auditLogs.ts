import { api } from "./client";

export interface BackendAuditLog {
  id: string;
  user: string;
  action: string;
  entity: string;
  entityId: string;
  details: string | null;
  createdAt: string;
}

/** Fetches the most recent audit trail entries. The Dashboard's "Recent
 * Activity" widget and the medicine detail "Timeline" both filter this
 * client-side, so one reasonably-sized fetch covers both. */
export function listAuditLogs(limit = 300): Promise<BackendAuditLog[]> {
  const query = new URLSearchParams({ limit: String(limit) });
  return api.get<BackendAuditLog[]>(`/audit-logs?${query.toString()}`);
}
