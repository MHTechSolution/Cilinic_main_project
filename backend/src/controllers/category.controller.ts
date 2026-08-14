import type { Request, Response } from "express";
import { categoryService } from "../services/category.service";
import { asyncHandler } from "../utils/asyncHandler";
import { sendCreated, sendSuccess } from "../utils/ApiResponse";
import { ApiError } from "../utils/ApiError";

export const categoryController = {
  list: asyncHandler(async (_req: Request, res: Response) => {
    const categories = await categoryService.list();
    sendSuccess(res, categories);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const category = await categoryService.getById(req.params.id);
    sendSuccess(res, category);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const category = await categoryService.create(req.user, req.body);
    sendCreated(res, category, "Category created successfully");
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const category = await categoryService.update(req.user, req.params.id, req.body);
    sendSuccess(res, category, "Category updated successfully");
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    await categoryService.remove(req.user, req.params.id);
    sendSuccess(res, null, "Category deleted successfully");
  }),
};
