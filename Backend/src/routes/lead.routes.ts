import { Router } from "express";
import { leadController } from "../controllers/lead.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { createLeadSchema } from "../validators/lead.validators.js";

const router = Router();

// Public: visitor submits a lead
router.post("/", validateRequest(createLeadSchema), leadController.createLead);

// Authenticated: card owner views / manages leads
router.get("/", authMiddleware, leadController.getLeads);
router.delete("/:id", authMiddleware, leadController.deleteLead);

export default router;
