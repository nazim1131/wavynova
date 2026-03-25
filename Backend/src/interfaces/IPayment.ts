import type { Document, Types } from "mongoose";

export type PaymentStatus = "created" | "captured" | "failed" | "refunded";

export interface IPayment extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  amount: number;
  currency: string;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  status: PaymentStatus;
  purpose: "subscription" | "card_order";
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}
