import mongoose, { Schema } from "mongoose";
import type { IProfile } from "../interfaces/IProfile.js";

const socialLinksSchema = new Schema(
  {
    personalLinkedIn: { type: String, default: "" },
    companyLinkedIn: { type: String, default: "" },
    personalInstagram: { type: String, default: "" },
    companyInstagram: { type: String, default: "" },
    personalTwitter: { type: String, default: "" },
    companyTwitter: { type: String, default: "" },
    personalFacebook: { type: String, default: "" },
    companyFacebook: { type: String, default: "" },
    github: { type: String, default: "" },
    leetcode: { type: String, default: "" },
    behance: { type: String, default: "" },
    dribbble: { type: String, default: "" },
    portfolioWebsite: { type: String, default: "" },
  },
  { _id: false }
);

const businessInfoSchema = new Schema(
  {
    companyName: { type: String, default: "" },
    officeAddress: { type: String, default: "" },
    companyPhone: { type: String, default: "" },
    companyEmail: { type: String, default: "" },
    companyDescription: { type: String, default: "" },
  },
  { _id: false }
);

const profileSchema = new Schema<IProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    accountType: { type: String, enum: ["individual", "business"], default: "individual" },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, default: "" },
    city: { type: String, default: "" },
    bio: { type: String, default: "" },
    profilePicture: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    socialLinks: { type: socialLinksSchema, default: () => ({}) },
    businessInfo: { type: businessInfoSchema, default: () => ({}) },
    qrCodeUrl: { type: String, default: "" },
    isPublished: { type: Boolean, default: false },
    monthlyUpdateCount: { type: Number, default: 0 },
    lastUpdateReset: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

profileSchema.index({ userId: 1 });

export const Profile = mongoose.model<IProfile>("Profile", profileSchema);
