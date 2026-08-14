import type { AuditAction, AuditEntity, AuditEntry } from "@/lib/types";
import type { BackendAuditLog } from "@/lib/api/auditLogs";

function safeParseDetails(details: string | null): Record<string, unknown> | undefined {
  if (!details) return undefined;
  try {
    return JSON.parse(details) as Record<string, unknown>;
  } catch {
    return undefined;
  }
}

export function toFrontendAuditEntry(dto: BackendAuditLog): AuditEntry {
  const meta = safeParseDetails(dto.details);
  const entityName =
    (meta?.medicineName as string | undefined) ??
    (meta?.name as string | undefined) ??
    (meta?.email as string | undefined) ??
    "";

  return {
    id: dto.id,
    actor: dto.user,
    action: dto.action as AuditAction,
    entity: dto.entity as AuditEntity,
    entityId: dto.entityId,
    entityName,
    timestamp: dto.createdAt,
    meta,
  };
}
