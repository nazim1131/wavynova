import { Router } from "express";
import { chatbotController } from "../controllers/chatbot.controller.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { chatMessageSchema } from "../validators/chatbot.validators.js";
import { chatbotRateLimiter } from "../config/rateLimit.js";

const router = Router();

// Public: visitors can chat with the AI assistant on the profile page
// Uses per-visitor rate limiting (10 msg/min per visitorId+profileId)
router.post("/message", chatbotRateLimiter, validateRequest(chatMessageSchema), chatbotController.sendMessage);

export default router;
