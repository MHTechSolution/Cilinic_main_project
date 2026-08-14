import { Router } from "express";
import { auditLogController } from "../controllers/auditLog.controller";
import { validate } from "../middleware/validate.middleware";
import { requireAuth } from "../middleware/auth.middleware";
import { listAuditLogsQuerySchema } from "../schemas/auditLog.schema";

const router = Router();

router.use(requireAuth);
router.get("/", validate(listAuditLogsQuerySchema), auditLogController.list);

export default router;
