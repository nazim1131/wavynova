import mongoose, { Schema } from "mongoose";
import type { ICardOrder } from "../interfaces/ICardOrder.js";

const shippingAddressSchema = new Schema(
  {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    country: { type: String, default: "India" },
  },
  { _id: false }
);

const cardOrderSchema = new Schema<ICardOrder>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    designType: { type: String, enum: ["premade", "custom"], required: true },
    designId: { type: String, default: "" },
    customDesignUrl: { type: String, default: "" },
    quantity: { type: Number, required: true, min: 1 },
    shippingAddress: { type: shippingAddressSchema, required: true },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    razorpayOrderId: { type: String, default: "" },
    razorpayPaymentId: { type: String, default: "" },
    amountPaid: { type: Number, required: true },
  },
  { timestamps: true }
);

cardOrderSchema.index({ userId: 1, createdAt: -1 });

export const CardOrder = mongoose.model<ICardOrder>("CardOrder", cardOrderSchema);
