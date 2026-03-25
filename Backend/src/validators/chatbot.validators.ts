import { z } from "zod/v4";

export const chatMessageSchema = z.object({
  message: z.string().min(1, "Message is required").max(1000),
  profileId: z.string().min(1, "Profile ID is required"),
  visitorId: z.string().min(1, "Visitor ID is required"),
});
