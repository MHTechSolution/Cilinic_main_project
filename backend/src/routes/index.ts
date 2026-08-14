import { Router } from "express";
import authRoutes from "./auth.routes";
import medicineRoutes from "./medicine.routes";
import categoryRoutes from "./category.routes";
import supplierRoutes from "./supplier.routes";
import settingsRoutes from "./settings.routes";
import auditLogRoutes from "./auditLog.routes";
import dashboardRoutes from "./dashboard.routes";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ success: true, message: "Clinic Medicine Inventory API is running", data: { status: "ok" } });
});

router.use("/auth", authRoutes);
router.use("/medicines", medicineRoutes);
router.use("/categories", categoryRoutes);
router.use("/suppliers", supplierRoutes);
router.use("/settings", settingsRoutes);
router.use("/audit-logs", auditLogRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;
