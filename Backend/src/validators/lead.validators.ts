import { z } from "zod/v4";

export const createLeadSchema = z.object({
  visitorName: z.string().min(2, "Name is required").max(100),
  visitorEmail: z.email("Invalid email address"),
  visitorPhone: z.string().max(20).optional(),
  profileId: z.string().min(1, "Profile ID is required"),
});
