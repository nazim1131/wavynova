import { Profile } from "../../models/Profile.model.js";
import { User } from "../../models/User.model.js";
import { Subscription } from "../../models/Subscription.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { generateProfileQrCode } from "../../utils/qrCode.js";
import { getMaxProfileUpdates } from "../../utils/planRules.js";
import type { IProfile } from "../../interfaces/IProfile.js";
import type { PlanSlug } from "../../constants/plan.js";

type ProfileUpdateInput = Partial<
  Pick<
    IProfile,
    "accountType" | "name" | "email" | "phone" | "city" | "bio" | "profilePicture" | "resumeUrl" | "socialLinks" | "businessInfo"
  >
>;

export class ProfileService {
  async getProfile(userId: string) {
    const profile = await Profile.findOne({ userId });
    return profile;
  }

  async createOrUpdateProfile(userId: string, data: ProfileUpdateInput) {
    const user = await User.findById(userId);
    if (!user) throw ApiError.notFound("User not found");

    let profile = await Profile.findOne({ userId });

    if (!profile) {
      // Create new profile
      profile = await Profile.create({
        userId,
        name: data.name ?? user.name,
        email: data.email ?? user.email,
        ...data,
      });

      // Generate QR code
      const qrCodeUrl = await generateProfileQrCode(user.username);
      profile.qrCodeUrl = qrCodeUrl;
      profile.isPublished = true;
      await profile.save();
    } else {
      // ── Enforce monthly update limit based on plan ──
      const subscription = await Subscription.findOne({ userId }).sort({ createdAt: -1 });

      if (subscription && subscription.status === "active") {
        const expiryDate = subscription.endDate || subscription.currentPeriodEnd;
        if (expiryDate && new Date(expiryDate) < new Date()) {
          subscription.status = "expired";
          await subscription.save();
        }
      }

      const plan = (subscription && subscription.status === "active") ? (subscription.plan as PlanSlug) : "starter";
      const maxUpdates = getMaxProfileUpdates(plan);

      if (maxUpdates !== null) {
        // Reset counter if 30 days have passed since last reset
        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        if (!profile.lastUpdateReset || profile.lastUpdateReset < thirtyDaysAgo) {
          profile.monthlyUpdateCount = 0;
          profile.lastUpdateReset = new Date();
        }

        if (profile.monthlyUpdateCount >= maxUpdates) {
          throw ApiError.forbidden(
            "You have reached the monthly update limit. Please upgrade your plan to continue updating your profile."
          );
        }

        profile.monthlyUpdateCount += 1;
      }

      // Update existing profile - DO NOT overwrite qrCodeUrl
      if (data.accountType !== undefined) profile.accountType = data.accountType as any;
      if (data.name !== undefined) profile.name = data.name;
      if (data.email !== undefined) profile.email = data.email;
      if (data.phone !== undefined) profile.phone = data.phone;
      if (data.city !== undefined) profile.city = data.city;
      if (data.bio !== undefined) profile.bio = data.bio;

      if (data.profilePicture !== undefined) profile.profilePicture = data.profilePicture;
      if (data.resumeUrl !== undefined) profile.resumeUrl = data.resumeUrl;

      if (data.socialLinks) {
        Object.assign(profile.socialLinks, data.socialLinks);
      }
      if (data.businessInfo) {
        Object.assign(profile.businessInfo, data.businessInfo);
      }

      // Auto-regenerate QR if missing or if it's the old data-url format
      if (!profile.qrCodeUrl || profile.qrCodeUrl.startsWith("data:")) {
        profile.qrCodeUrl = await generateProfileQrCode(user.username);
      }

      await profile.save();
    }

    return profile;
  }

  async publishProfile(userId: string) {
    const profile = await Profile.findOne({ userId });
    if (!profile) throw ApiError.notFound("Profile not found");

    const user = await User.findById(userId);
    if (!user) throw ApiError.notFound("User not found");

    if (!profile.qrCodeUrl) {
      profile.qrCodeUrl = await generateProfileQrCode(user.username);
    }

    profile.isPublished = true;
    await profile.save();

    return profile;
  }

  async unpublishProfile(userId: string) {
    const profile = await Profile.findOneAndUpdate(
      { userId },
      { isPublished: false },
      { new: true }
    );
    if (!profile) throw ApiError.notFound("Profile not found");
    return profile;
  }

  async regenerateQrCode(userId: string) {
    const profile = await Profile.findOne({ userId });
    if (!profile) throw ApiError.notFound("Profile not found");

    const user = await User.findById(userId);
    if (!user) throw ApiError.notFound("User not found");

    profile.qrCodeUrl = await generateProfileQrCode(user.username);
    await profile.save();

    return { qrCodeUrl: profile.qrCodeUrl };
  }
}

export const profileService = new ProfileService();
