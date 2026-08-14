import { Router } from "express";
import rateLimit from "express-rate-limit";
import { authController } from "../controllers/auth.controller";
import { validate } from "../middleware/validate.middleware";
import { requireAuth } from "../middleware/auth.middleware";
import { registerSchema, loginSchema, changePasswordSchema } from "../schemas/auth.schema";
import { authService } from "../services/auth.service";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

// Slow down brute-force attempts against the login endpoint. Generous
// enough for normal clinic use (a manager mistyping a password a few
// times) while still blocking automated guessing.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many login attempts. Please try again later." },
});

/**
 * Registration is open ONLY for first-run setup (no manager exists yet).
 * Once an account exists, creating additional accounts requires an
 * authenticated manager.
 */
router.post(
  "/register",
  validate(registerSchema),
  asyncHandler(async (req, res, next) => {
    const setupComplete = await authService.hasAnyManager();
    if (setupComplete) {
      // Defer to requireAuth so the same route can be reused by an
      // already-logged-in manager to create a second account.
      requireAuth(req, res, (err?: unknown) => {
        if (err) return next(err);
        if (req.user?.role !== "admin" && req.user?.role !== "manager") {
          next(ApiError.forbidden());
          return;
        }
        authController.register(req, res, next);
      });
      return;
    }
    authController.register(req, res, next);
  }),
);

router.post("/login", loginLimiter, validate(loginSchema), authController.login);
router.get("/setup-status", authController.setupStatus);

router.use(requireAuth);
router.post("/logout", authController.logout);
router.get("/me", authController.me);
router.put("/change-password", validate(changePasswordSchema), authController.changePassword);

export default router;
