import { Router } from "express";
import { cardOrderController } from "../controllers/cardOrder.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { createCardOrderSchema } from "../validators/cardOrder.validators.js";

const router = Router();

router.use(authMiddleware);

// User routes
router.post("/", validateRequest(createCardOrderSchema), cardOrderController.createOrder);
router.get("/", cardOrderController.getOrders);
router.get("/:id", cardOrderController.getOrder);

// Admin routes
router.patch("/:id/status", roleMiddleware("admin"), cardOrderController.updateStatus);
router.post("/:id/confirm-payment", roleMiddleware("admin"), cardOrderController.confirmPayment);

export default router;
