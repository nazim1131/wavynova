import type { Document, Types } from "mongoose";

export type CardOrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
export type CardDesignType = "premade" | "custom";

export interface ICardOrder extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  designType: CardDesignType;
  designId?: string;
  customDesignUrl?: string;
  quantity: number;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  status: CardOrderStatus;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  amountPaid: number;
  createdAt: Date;
  updatedAt: Date;
}
