import { Router } from "express";
import { supplierController } from "../controllers/supplier.controller";
import { validate } from "../middleware/validate.middleware";
import { requireAuth } from "../middleware/auth.middleware";
import { createSupplierSchema, updateSupplierSchema, supplierIdParamSchema } from "../schemas/supplier.schema";

const router = Router();

router.get("/", supplierController.list);
router.get("/:id", validate(supplierIdParamSchema), supplierController.getById);

router.use(requireAuth);

router.post("/", validate(createSupplierSchema), supplierController.create);
router.put("/:id", validate(updateSupplierSchema), supplierController.update);
router.delete("/:id", validate(supplierIdParamSchema), supplierController.remove);

export default router;
