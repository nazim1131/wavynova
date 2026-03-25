import type { Document, Types } from "mongoose";
import type { PlanSlug } from "../constants/plan.js";

export type SubscriptionStatus = "active" | "cancelled" | "expired" | "past_due";

export interface ISubscription extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  plan: PlanSlug;
  status: SubscriptionStatus;
  razorpaySubscriptionId?: string;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  startDate?: Date;
  endDate?: Date;
  remindersSent: number[];
  cancelledAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
