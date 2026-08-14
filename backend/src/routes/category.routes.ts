import { Router } from "express";
import { categoryController } from "../controllers/category.controller";
import { validate } from "../middleware/validate.middleware";
import { requireAuth } from "../middleware/auth.middleware";
import { createCategorySchema, updateCategorySchema, categoryIdParamSchema } from "../schemas/category.schema";

const router = Router();

router.get("/", categoryController.list);
router.get("/:id", validate(categoryIdParamSchema), categoryController.getById);

router.use(requireAuth);

router.post("/", validate(createCategorySchema), categoryController.create);
router.put("/:id", validate(updateCategorySchema), categoryController.update);
router.delete("/:id", validate(categoryIdParamSchema), categoryController.remove);

export default router;
