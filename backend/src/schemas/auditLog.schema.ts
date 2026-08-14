import { z } from "zod";
import { AUDIT_ACTIONS, AUDIT_ENTITIES } from "../types";

export const listAuditLogsQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(200).default(50),
    entity: z.enum(AUDIT_ENTITIES).optional(),
    action: z.enum(AUDIT_ACTIONS).optional(),
    user: z.string().optional(),
    entityId: z.string().optional(),
    from: z.string().optional(),
    to: z.string().optional(),
  }),
});

export type ListAuditLogsQuery = z.infer<typeof listAuditLogsQuerySchema>["query"];
