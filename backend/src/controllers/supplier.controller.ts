import type { Request, Response } from "express";
import { supplierService } from "../services/supplier.service";
import { asyncHandler } from "../utils/asyncHandler";
import { sendCreated, sendSuccess } from "../utils/ApiResponse";
import { ApiError } from "../utils/ApiError";

export const supplierController = {
  list: asyncHandler(async (_req: Request, res: Response) => {
    const suppliers = await supplierService.list();
    sendSuccess(res, suppliers);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const supplier = await supplierService.getById(req.params.id);
    sendSuccess(res, supplier);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const supplier = await supplierService.create(req.user, req.body);
    sendCreated(res, supplier, "Supplier created successfully");
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    const supplier = await supplierService.update(req.user, req.params.id, req.body);
    sendSuccess(res, supplier, "Supplier updated successfully");
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw ApiError.unauthorized();
    await supplierService.remove(req.user, req.params.id);
    sendSuccess(res, null, "Supplier deleted successfully");
  }),
};
