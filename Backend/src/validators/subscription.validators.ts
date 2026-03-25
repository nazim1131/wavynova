import { z } from "zod/v4";
import { PLANS } from "../constants/plan.js";

export const createSubscriptionSchema = z.object({
  plan: z.enum([PLANS.STARTER, PLANS.PROFESSIONAL, PLANS.ENTERPRISE]),
});

export const updateSubscriptionSchema = z.object({
  plan: z.enum([PLANS.STARTER, PLANS.PROFESSIONAL, PLANS.ENTERPRISE]),
});
