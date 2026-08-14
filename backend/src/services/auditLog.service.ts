import { auditLogRepository } from "../repositories/auditLog.repository";
import type { AuditAction, AuditEntity, AuthenticatedUser } from "../types";
import type { ListAuditLogsQuery } from "../schemas/auditLog.schema";
import { logger } from "../utils/logger";

export const auditLogService = {
  /**
   * Records an audit trail entry. Every mutating action in the system
   * (create/update/archive/restore/delete/stock_adjust/login/logout)
   * calls this so there is always a durable record of "who did what".
   *
   * Deliberately never throws — a logging failure must never block the
   * primary business operation that triggered it.
   */
  async record(
    actor: AuthenticatedUser | { name: string; email: string },
    action: AuditAction,
    entity: AuditEntity,
    entityId: string,
    details?: Record<string, unknown>,
  ): Promise<void> {
    try {
      await auditLogRepository.create({
        user: "email" in actor ? actor.email : "system",
        action,
        entity,
        entityId,
        details,
      });
    } catch (err) {
      logger.error("Failed to write audit log", err);
    }
  },

  list(query: ListAuditLogsQuery) {
    return auditLogRepository.findMany(query);
  },

  recent(limit?: number) {
    return auditLogRepository.findRecent(limit);
  },
};
