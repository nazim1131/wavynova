import { Router, type Request, type Response, type NextFunction } from "express";
import { contactEmailService } from "../services/email/contactEmail.service.js";
import { ApiError } from "../utils/ApiError.js";

const router = Router();

router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, message } = req.body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      throw ApiError.badRequest("Name is required");
    }
    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw ApiError.badRequest("A valid email is required");
    }
    if (!message || typeof message !== "string" || message.trim().length === 0) {
      throw ApiError.badRequest("Message is required");
    }

    await contactEmailService.sendContactMessage(name.trim(), email.trim(), message.trim());

    res.status(200).json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    next(error);
  }
});

export default router;
