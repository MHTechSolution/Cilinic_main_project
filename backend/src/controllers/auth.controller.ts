import type { Request, Response } from "express";
import { authService } from "../services/auth.service";
import { asyncHandler } from "../utils/asyncHandler";
import { sendCreated, sendSuccess } from "../utils/ApiResponse";
import { ApiError } from "../utils/ApiError";

export const authController = {
  /**
   * Open only when no Clinic Manager account exists yet (first-run setup).
   * Once at least one account exists, this route requires an authenticated
   * manager/admin — enforced in routes/auth.routes.ts.
   */
  register: asyncHandler(async (req: Request, res: Response) => {
    const manager = await authService.register(req.body);
    sendCreated(res, manager, "Account created successfully");
  }),

  login: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.login(req.body);
    sendSuccess(res, result, "Login successful");
  }),

  logout: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    await authService.logout(req.user);
    sendSuccess(res, null, "Logged out successfully");
  }),

  me: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const manager = await authService.me(req.user.id);
    sendSuccess(res, manager);
  }),

  changePassword: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    await authService.changePassword(req.user.id, req.body);
    sendSuccess(res, null, "Password changed successfully");
  }),

  setupStatus: asyncHandler(async (_req: Request, res: Response) => {
    const hasManager = await authService.hasAnyManager();
    sendSuccess(res, { setupComplete: hasManager });
  }),
};
