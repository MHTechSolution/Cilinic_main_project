import type { Request, Response } from "express";
import { auditLogService } from "../services/auditLog.service";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/ApiResponse";

export const auditLogController = {
  list: asyncHandler(async (req: Request, res: Response) => {
    const { items, total } = await auditLogService.list(req.query as never);
    const { page, limit } = req.query as unknown as { page: number; limit: number };
    sendSuccess(res, items, "Success", 200, {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  }),
};
