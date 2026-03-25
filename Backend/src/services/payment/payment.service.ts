import { Payment } from "../../models/Payment.model.js";
import { ApiError } from "../../utils/ApiError.js";
import crypto from "crypto";
import { env } from "../../config/env.js";

interface VerifyPaymentInput {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export class PaymentService {
  async createPaymentRecord(
    userId: string,
    amount: number,
    razorpayOrderId: string,
    purpose: "subscription" | "card_order"
  ) {
    return Payment.create({
      userId,
      amount,
      razorpayOrderId,
      purpose,
      status: "created",
    });
  }

  async verifyPayment(userId: string, input: VerifyPaymentInput) {
    const payment = await Payment.findOne({
      razorpayOrderId: input.razorpayOrderId,
    });

    if (!payment) throw ApiError.notFound("Payment record not found");

    // Ownership check – ensure the payment belongs to the requesting user
    if (payment.userId.toString() !== userId) {
      throw ApiError.forbidden("You are not authorized to verify this payment");
    }

    // Verify signature
    const body = input.razorpayOrderId + "|" + input.razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac("sha256", env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== input.razorpaySignature) {
      payment.status = "failed";
      await payment.save();
      throw ApiError.badRequest("Payment verification failed");
    }

    payment.razorpayPaymentId = input.razorpayPaymentId;
    payment.razorpaySignature = input.razorpaySignature;
    payment.status = "captured";
    await payment.save();

    return payment;
  }

  async getPaymentHistory(userId: string) {
    return Payment.find({ userId }).sort({ createdAt: -1 }).lean();
  }
}

export const paymentService = new PaymentService();
