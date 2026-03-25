import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { publicProfileService } from "../services/profile/publicProfile.service.js";

export const publicProfileController = {
  getProfile: asyncHandler(async (req: Request, res: Response) => {
    const username = req.params["username"] as string;
    const profile = await publicProfileService.getPublicProfile(username);
    res.json({ success: true, data: profile });
  }),
};
