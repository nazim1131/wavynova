import { Router } from "express";
import { subscriptionController } from "../controllers/subscription.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { createSubscriptionSchema, updateSubscriptionSchema } from "../validators/subscription.validators.js";

const router = Router();

// Public: list plans
router.get("/plans", subscriptionController.getPlans);

// Authenticated routes
router.use(authMiddleware);
router.get("/", subscriptionController.getMySubscription);
router.post("/", validateRequest(createSubscriptionSchema), subscriptionController.createSubscription);
router.put("/upgrade", validateRequest(updateSubscriptionSchema), subscriptionController.upgradePlan);
router.post("/cancel", subscriptionController.cancelSubscription);
export default router;
