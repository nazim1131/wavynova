import mongoose, { Schema } from "mongoose";
import type { ISubscription } from "../interfaces/ISubscription.js";
import { PLANS } from "../constants/plan.js";

const subscriptionSchema = new Schema<ISubscription>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    plan: {
      type: String,
      enum: Object.values(PLANS),
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "cancelled", "expired", "past_due"],
      default: "active",
    },
    razorpaySubscriptionId: { type: String, default: "" },
    currentPeriodStart: { type: Date, required: true },
    currentPeriodEnd: { type: Date, required: true },
    startDate: { type: Date },
    endDate: { type: Date },
    remindersSent: { type: [Number], default: [] },
    cancelledAt: { type: Date, default: undefined },
  },
  { timestamps: true }
);

subscriptionSchema.index({ userId: 1 });
subscriptionSchema.index({ status: 1 });

export const Subscription = mongoose.model<ISubscription>("Subscription", subscriptionSchema);
