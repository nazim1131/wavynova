import { Profile } from "../../models/Profile.model.js";
import { User } from "../../models/User.model.js";
import { Subscription } from "../../models/Subscription.model.js";
import { ApiError } from "../../utils/ApiError.js";

export class PublicProfileService {
  async getPublicProfile(username: string) {
    const user = await User.findOne({ username });
    if (!user) throw ApiError.notFound("Profile not found");

    const profile = await Profile.findOne({ userId: user._id });
    if (!profile || !profile.isPublished) {
      throw ApiError.notFound("Profile not found or not published");
    }

    // Fetch the latest subscription
    const subscription = await Subscription.findOne({
      userId: profile.userId,
    }).sort({ createdAt: -1 });

    // REAL-TIME EXPIRY CHECK
    if (subscription && subscription.status === "active") {
      const expiryDate = subscription.endDate || subscription.currentPeriodEnd;
      if (expiryDate && new Date(expiryDate) < new Date()) {
        subscription.status = "expired";
        await subscription.save();
      }
    }

    if (!subscription || subscription.status !== "active") {
      throw ApiError.forbidden("Subscription expired");
    }

    const plan = subscription.plan;

    // Build a filtered response – only include non-empty fields
    const response: Record<string, unknown> = {
      _id: profile._id,
      name: profile.name,
      accountType: profile.accountType,
    };

    // Owner details (only include non-empty)
    if (profile.email) response["email"] = profile.email;
    if (profile.phone) response["phone"] = profile.phone;
    if (profile.city) response["city"] = profile.city;
    if (profile.bio) response["bio"] = profile.bio;
    if (profile.profilePicture) {
      response["profilePicture"] = profile.profilePicture;
    }
    if (profile.resumeUrl) {
      response["resumeUrl"] = profile.resumeUrl;
    }
    if (profile.qrCodeUrl) response["qrCodeUrl"] = profile.qrCodeUrl;

    // Social links – filter out empty strings
    const socialLinks: Record<string, string> = {};
    const sl = profile.socialLinks as any;
    if (sl) {
      const entries = Object.entries(sl.toObject ? sl.toObject() : sl) as [string, string][];
      for (const [key, value] of entries) {
        if (value && key !== "_id") {
          socialLinks[key] = value;
        }
      }
    }
    if (Object.keys(socialLinks).length > 0) {
      response["socialLinks"] = socialLinks;
    }

    // Business info – only if the user is a business account
    if (profile.accountType === "business" && profile.businessInfo) {
      const businessInfo: Record<string, string> = {};
      const bi = profile.businessInfo as any;
      const biEntries = Object.entries(bi.toObject ? bi.toObject() : bi) as [string, string][];
      for (const [key, value] of biEntries) {
        if (value && key !== "_id") {
          businessInfo[key] = value;
        }
      }
      if (Object.keys(businessInfo).length > 0) {
        response["businessInfo"] = businessInfo;
      }
    }

    return { profile: response, plan };
  }
}

export const publicProfileService = new PublicProfileService();
