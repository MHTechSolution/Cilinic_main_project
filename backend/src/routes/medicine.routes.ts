import { Router } from "express";
import { medicineController } from "../controllers/medicine.controller";
import { validate } from "../middleware/validate.middleware";
import { requireAuth } from "../middleware/auth.middleware";
import { uploadMedicineImage } from "../middleware/upload.middleware";
import {
  createMedicineSchema,
  updateMedicineSchema,
  medicineIdParamSchema,
  listMedicinesQuerySchema,
  stockAdjustSchema,
} from "../schemas/medicine.schema";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

// Reads are available without auth so, e.g., a read-only kiosk display
// could show inventory. Remove `router.use(requireAuth)` placement below
// to also lock down reads if that's not desired for your clinic.
router.get("/", validate(listMedicinesQuerySchema), medicineController.list);
router.get("/:id", validate(medicineIdParamSchema), medicineController.getById);
router.get("/:id/stock-history", validate(medicineIdParamSchema), medicineController.getStockHistory);

router.use(requireAuth);

router.post("/", validate(createMedicineSchema), medicineController.create);
router.put("/:id", validate(updateMedicineSchema), medicineController.update);
router.patch("/:id/archive", validate(medicineIdParamSchema), medicineController.archive);
router.patch("/:id/restore", validate(medicineIdParamSchema), medicineController.restore);
router.delete("/:id", validate(medicineIdParamSchema), medicineController.remove);
router.post("/:id/stock-adjust", validate(stockAdjustSchema), medicineController.adjustStock);

router.post(
  "/:id/image",
  validate(medicineIdParamSchema),
  asyncHandler(async (req, res, next) => {
    uploadMedicineImage(req, res, (err) => {
      if (err) return next(err);
      next();
    });
  }),
  medicineController.uploadImage,
);

export default router;
