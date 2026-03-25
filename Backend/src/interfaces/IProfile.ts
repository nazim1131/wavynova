import type { Document, Types } from "mongoose";

export type AccountType = "individual" | "business";

export interface ISocialLinks {
  personalLinkedIn?: string;
  companyLinkedIn?: string;
  personalInstagram?: string;
  companyInstagram?: string;
  personalTwitter?: string;
  companyTwitter?: string;
  personalFacebook?: string;
  companyFacebook?: string;
  github?: string;
  leetcode?: string;
  behance?: string;
  dribbble?: string;
  portfolioWebsite?: string;
}

export interface IBusinessInfo {
  companyName?: string;
  officeAddress?: string;
  companyPhone?: string;
  companyEmail?: string;
  companyDescription?: string;
}

export interface IProfile extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  accountType: AccountType;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  bio?: string;
  profilePicture?: string;
  resumeUrl?: string;
  socialLinks: ISocialLinks;
  businessInfo: IBusinessInfo;
  qrCodeUrl?: string;
  isPublished: boolean;
  monthlyUpdateCount: number;
  lastUpdateReset: Date;
  createdAt: Date;
  updatedAt: Date;
}
