import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "./auth.routes.js";
import profileRoutes from "./profile.routes.js";
import publicProfileRoutes from "./publicProfile.routes.js";
import leadRoutes from "./lead.routes.js";
import subscriptionRoutes from "./subscription.routes.js";
import paymentRoutes from "./payment.routes.js";
import cardOrderRoutes from "./cardOrder.routes.js";
import chatbotRoutes from "./chatbot.routes.js";
import contactRoutes from "./contact.routes.js";

const router = Router();

router.use((req, res, next) => {
  console.log(`[GLOBAL LOG] ${req.method} ${req.url}`);
  next();
});

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/profile", profileRoutes);
router.use("/p", publicProfileRoutes);
router.use("/leads", leadRoutes);
router.use("/subscriptions", subscriptionRoutes);
router.use("/payments", paymentRoutes);
router.use("/card-orders", cardOrderRoutes);
router.use("/chatbot", chatbotRoutes);
router.use("/contact", contactRoutes);

export default router;
