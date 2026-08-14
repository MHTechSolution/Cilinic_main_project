import type { Request, Response } from "express";
import path from "path";
import { medicineService } from "../services/medicine.service";
import { asyncHandler } from "../utils/asyncHandler";
import { sendCreated, sendSuccess } from "../utils/ApiResponse";
import { ApiError } from "../utils/ApiError";

export const medicineController = {
  list: asyncHandler(async (req: Request, res: Response) => {
    const result = await medicineService.list(req.query as never);
    sendSuccess(res, result.items, "Success", 200, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const medicine = await medicineService.getById(req.params.id);
    sendSuccess(res, medicine);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const medicine = await medicineService.create(req.user, req.body);
    sendCreated(res, medicine, "Medicine created successfully");
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const medicine = await medicineService.update(req.user, req.params.id, req.body);
    sendSuccess(res, medicine, "Medicine updated successfully");
  }),

  archive: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const medicine = await medicineService.archive(req.user, req.params.id);
    sendSuccess(res, medicine, "Medicine archived successfully");
  }),

  restore: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const medicine = await medicineService.restore(req.user, req.params.id);
    sendSuccess(res, medicine, "Medicine restored successfully");
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    await medicineService.remove(req.user, req.params.id);
    sendSuccess(res, null, "Medicine permanently deleted");
  }),

  adjustStock: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const medicine = await medicineService.adjustStock(req.user, req.params.id, req.body);
    sendSuccess(res, medicine, "Stock adjusted successfully");
  }),

  getStockHistory: asyncHandler(async (req: Request, res: Response) => {
    const history = await medicineService.getStockHistory(req.params.id);
    sendSuccess(res, history);
  }),

  uploadImage: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    if (!req.file) throw ApiError.badRequest("No image file was uploaded");

    // Store a relative, web-servable path (see app.ts static mount) rather
    // than an absolute filesystem path, so the value stays portable if the
    // clinic ever moves the app to a different folder or machine.
    const imagePath = path.posix.join("/uploads/medicines", req.file.filename);
    const medicine = await medicineService.attachImage(req.user, req.params.id, imagePath);
    sendSuccess(res, medicine, "Image uploaded successfully");
  }),
};
