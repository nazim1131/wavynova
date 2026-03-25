import { Router } from "express";
import { paymentController } from "../controllers/payment.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { razorpayWebhookGuard } from "../middleware/razorpayWebhookGuard.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { verifyPaymentSchema } from "../validators/payment.validators.js";

const router = Router();

// Webhook (verified by HMAC)
router.post("/webhook", razorpayWebhookGuard, paymentController.webhookHandler);

// Authenticated
router.use(authMiddleware);
router.post("/verify", validateRequest(verifyPaymentSchema), paymentController.verifyPayment);
router.get("/history", paymentController.getPaymentHistory);

export default router;
