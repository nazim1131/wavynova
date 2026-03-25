import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authRateLimiter } from "../config/rateLimit.js";
import { registerSchema, loginSchema, refreshTokenSchema } from "../validators/auth.validators.js";

const router = Router();

router.post("/register", authRateLimiter, validateRequest(registerSchema), authController.register);
router.post("/login", authRateLimiter, validateRequest(loginSchema), authController.login);
router.post("/refresh", validateRequest(refreshTokenSchema), authController.refreshToken);
router.post("/logout", authMiddleware, authController.logout);
router.get("/me", authMiddleware, authController.getMe);

export default router;
