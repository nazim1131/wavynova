import { Router } from "express";
import { publicProfileController } from "../controllers/publicProfile.controller.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { usernameParamSchema } from "../validators/profile.validators.js";

const router = Router();

// Public endpoint: GET /api/p/:username
router.get("/:username", validateRequest(usernameParamSchema, "params"), publicProfileController.getProfile);

export default router;
