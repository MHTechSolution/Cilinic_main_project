import type { Request, Response } from "express";
import { dashboardService } from "../services/dashboard.service";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/ApiResponse";

export const dashboardController = {
  stats: asyncHandler(async (_req: Request, res: Response) => {
    const stats = await dashboardService.getStats();
    sendSuccess(res, stats);
  }),
};
