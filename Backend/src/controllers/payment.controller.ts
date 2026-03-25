import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { paymentService } from "../services/payment/payment.service.js";
import { subscriptionService } from "../services/subscription/subscription.service.js";
import type { PlanSlug } from "../constants/plan.js";

export const paymentController = {
  verifyPayment: asyncHandler(async (req: Request, res: Response) => {
    const payment = await paymentService.verifyPayment(req.userId!, req.body);

    // If this payment was for a subscription, activate it
    if (payment.purpose === "subscription" && payment.status === "captured") {
      const meta = payment.metadata as Record<string, unknown> | undefined;
      const plan = meta?.plan as PlanSlug | undefined;
      if (plan) {
        await subscriptionService.activateFromPayment(
          payment.userId.toString(),
          plan,
          (meta?.razorpaySubscriptionId as string) ?? ""
        );
      }
    }

    res.json({ success: true, data: payment });
  }),

  getPaymentHistory: asyncHandler(async (req: Request, res: Response) => {
    const payments = await paymentService.getPaymentHistory(req.userId!);
    res.json({ success: true, data: payments });
  }),

  webhookHandler: asyncHandler(async (req: Request, res: Response) => {
    const { event, payload } = req.body;
    await subscriptionService.handleWebhookEvent(event, payload);
    res.json({ success: true });
  }),
};
