import type { Request, Response } from "express";
import { settingsService } from "../services/settings.service";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/ApiResponse";
import { ApiError } from "../utils/ApiError";

export const settingsController = {
  get: asyncHandler(async (_req: Request, res: Response) => {
    const settings = await settingsService.get();
    sendSuccess(res, settings);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const settings = await settingsService.update(req.user, req.body);
    sendSuccess(res, settings, "Settings updated successfully");
  }),
};
