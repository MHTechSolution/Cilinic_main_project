import { Prisma } from "@prisma/client";
import { prisma } from "../database/prisma";
import type { AuditAction, AuditEntity } from "../types";
import type { ListAuditLogsQuery } from "../schemas/auditLog.schema";

export const auditLogRepository = {
  create(data: {
    user: string;
    action: AuditAction;
    entity: AuditEntity;
    entityId: string;
    details?: Record<string, unknown>;
  }) {
    return prisma.auditLog.create({
      data: {
        user: data.user,
        action: data.action,
        entity: data.entity,
        entityId: data.entityId,
        details: data.details ? JSON.stringify(data.details) : null,
      },
    });
  },

  async findMany(query: ListAuditLogsQuery) {
    const { page, limit, entity, action, user, entityId, from, to } = query;

    const where: Prisma.AuditLogWhereInput = {};
    if (entity) where.entity = entity;
    if (action) where.action = action;
    if (entityId) where.entityId = entityId;
    if (user) where.user = { contains: user };
    if (from || to) {
      where.createdAt = {
        ...(from ? { gte: new Date(from) } : {}),
        ...(to ? { lte: new Date(to) } : {}),
      };
    }

    const [items, total] = await Promise.all([
      prisma.auditLog.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.auditLog.count({ where }),
    ]);

    return { items, total };
  },

  findRecent(limit = 10) {
    return prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: limit });
  },
};
