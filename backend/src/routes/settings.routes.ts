import { Router } from "express";
import { settingsController } from "../controllers/settings.controller";
import { validate } from "../middleware/validate.middleware";
import { requireAuth } from "../middleware/auth.middleware";
import { updateSettingsSchema } from "../schemas/settings.schema";

const router = Router();

router.get("/", settingsController.get);
router.put("/", requireAuth, validate(updateSettingsSchema), settingsController.update);

export default router;
