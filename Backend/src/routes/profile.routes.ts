import { Router } from "express";
import { profileController } from "../controllers/profile.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { updateProfileSchema } from "../validators/profile.validators.js";
import { uploadMiddleware } from "../middleware/upload.middleware.js";

const router = Router();

router.use(authMiddleware);
router.get("/", profileController.getProfile);
router.put(
  "/",
  uploadMiddleware.fields([{ name: "profilePicture", maxCount: 1 }, { name: "resume", maxCount: 1 }]),
  (req, res, next) => {
    console.log("REQ_BODY_DUMP: ", req.body);
    
    // Parse JSON strings sent via FormData before Zod validation
    if (typeof req.body.socialLinks === "string") {
      try { req.body.socialLinks = JSON.parse(req.body.socialLinks); } catch (e) {
        console.error("socialLinks parse error:", e);
      }
    }
    if (typeof req.body.businessInfo === "string") {
      try { req.body.businessInfo = JSON.parse(req.body.businessInfo); } catch (e) {
        console.error("businessInfo parse error:", e);
      }
    }
    
    // Strip file fields from body so Zod strict validation doesn't fail
    delete req.body.profilePicture;
    delete req.body.resume;
    delete req.body.resumeUrl;

    next();
  },
  validateRequest(updateProfileSchema),
  profileController.updateProfile
);
router.patch("/publish", profileController.publishProfile);
router.patch("/unpublish", profileController.unpublishProfile);
router.post("/qr-code", profileController.regenerateQrCode);
router.get("/qr/download", profileController.downloadQrCode);

export default router;
