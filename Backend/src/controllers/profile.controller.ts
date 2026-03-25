import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { profileService } from "../services/profile/profile.service.js";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const profileController = {
  getProfile: asyncHandler(async (req: Request, res: Response) => {
    const profile = await profileService.getProfile(req.userId!);
    res.json({ success: true, data: profile, profile });
  }),

  updateProfile: asyncHandler(async (req: Request, res: Response) => {
    const data = { ...req.body };

    // Safety checks against wiping existing uploads
    if (!data.profilePicture) delete data.profilePicture;
    if (!data.resumeUrl) delete data.resumeUrl;

    // Attach uploaded files paths
    const files = (req as any).files as { [fieldname: string]: any[] } | undefined;
    if (files) {
      if (files["profilePicture"]?.[0]) {
        data.profilePicture = `/uploads/profile/${files["profilePicture"][0].filename}`;
      }
      if (files["resume"]?.[0]) {
        data.resumeUrl = `/uploads/resume/${files["resume"][0].filename}`;
      }
    }

    const profile = await profileService.createOrUpdateProfile(req.userId!, data);
    res.json({ success: true, data: profile, profile });
  }),

  publishProfile: asyncHandler(async (req: Request, res: Response) => {
    const profile = await profileService.publishProfile(req.userId!);
    res.json({ success: true, data: profile });
  }),

  unpublishProfile: asyncHandler(async (req: Request, res: Response) => {
    const profile = await profileService.unpublishProfile(req.userId!);
    res.json({ success: true, data: profile });
  }),

  regenerateQrCode: asyncHandler(async (req: Request, res: Response) => {
    const result = await profileService.regenerateQrCode(req.userId!);
    res.json({ success: true, data: result });
  }),

  downloadQrCode: asyncHandler(async (req: Request, res: Response) => {
    const profile = await profileService.getProfile(req.userId!);
    if (!profile || !profile.qrCodeUrl) {
      res.status(404).json({ success: false, message: "QR code not found" });
      return;
    }

    const filePath = path.join(__dirname, "../../public", profile.qrCodeUrl);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ success: false, message: "QR file could not be located" });
      return;
    }

    res.download(filePath);
  }),
};
