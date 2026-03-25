import { z } from "zod/v4";

const socialLinksSchema = z.object({
  personalLinkedIn: z.string().url().optional().or(z.literal("")),
  companyLinkedIn: z.string().url().optional().or(z.literal("")),
  personalInstagram: z.string().url().optional().or(z.literal("")),
  companyInstagram: z.string().url().optional().or(z.literal("")),
  personalTwitter: z.string().url().optional().or(z.literal("")),
  companyTwitter: z.string().url().optional().or(z.literal("")),
  personalFacebook: z.string().url().optional().or(z.literal("")),
  companyFacebook: z.string().url().optional().or(z.literal("")),
  github: z.string().url().optional().or(z.literal("")),
  leetcode: z.string().url().optional().or(z.literal("")),
  behance: z.string().url().optional().or(z.literal("")),
  dribbble: z.string().url().optional().or(z.literal("")),
  portfolioWebsite: z.string().url().optional().or(z.literal("")),
}).optional();

const businessInfoSchema = z.object({
  companyName: z.string().max(200).optional().or(z.literal("")),
  officeAddress: z.string().max(500).optional().or(z.literal("")),
  companyPhone: z.string().max(20).optional().or(z.literal("")),
  companyEmail: z.email().optional().or(z.literal("")),
  companyDescription: z.string().max(1000).optional().or(z.literal("")),
}).optional();

export const updateProfileSchema = z.object({
  accountType: z.enum(["individual", "business"]).optional(),
  name: z.string().min(2).max(100).optional(),
  email: z.email().optional(),
  phone: z.string().max(20).optional().or(z.literal("")),
  city: z.string().max(100).optional().or(z.literal("")),
  bio: z.string().max(500).optional().or(z.literal("")),
  socialLinks: socialLinksSchema,
  businessInfo: businessInfoSchema,
});

export const usernameParamSchema = z.object({
  username: z.string().min(3).max(30),
});
