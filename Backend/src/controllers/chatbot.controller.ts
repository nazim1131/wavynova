import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { aiChatService } from "../services/chatbot/aiChat.service.js";

export const chatbotController = {
  sendMessage: asyncHandler(async (req: Request, res: Response) => {
    const { profileId, visitorId, message } = req.body;
    const reply = await aiChatService.chat({ profileId, visitorId, message });
    res.json({ success: true, data: { reply } });
  }),
};
