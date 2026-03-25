import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { subscriptionService } from "../services/subscription/subscription.service.js";
import { planService } from "../services/subscription/plan.service.js";

export const subscriptionController = {
  getPlans: asyncHandler(async (_req: Request, res: Response) => {
    const plans = planService.getAllPlans();
    res.json({ success: true, data: plans });
  }),

  getMySubscription: asyncHandler(async (req: Request, res: Response) => {
    const subscription = await subscriptionService.getSubscription(req.userId!);
    console.log(`[SubscriptionAPI] userId=${req.userId} subscription=${subscription ? JSON.stringify({ plan: subscription.plan, status: subscription.status, currentPeriodEnd: subscription.currentPeriodEnd, createdAt: subscription.createdAt }) : 'NULL'}`);

    if (!subscription) {
      res.json({ success: true, data: null });
      return;
    }

    // Compute nextBillingDate from currentPeriodEnd or createdAt + 30 days
    let nextBillingDate: Date | null = null;
    if (subscription.status === "active") {
      if (subscription.currentPeriodEnd) {
        nextBillingDate = new Date(subscription.currentPeriodEnd);
      } else if (subscription.createdAt) {
        const d = new Date(subscription.createdAt);
        d.setDate(d.getDate() + 30);
        nextBillingDate = d;
      }
    }

    res.json({
      success: true,
      data: {
        plan: subscription.plan,
        status: subscription.status,
        currentPeriodStart: subscription.currentPeriodStart,
        currentPeriodEnd: subscription.currentPeriodEnd,
        nextBillingDate,
      },
    });
  }),

  createSubscription: asyncHandler(async (req: Request, res: Response) => {
    const result = await subscriptionService.createSubscription(req.userId!, req.body.plan);
    res.status(201).json({ success: true, data: result });
  }),

  upgradePlan: asyncHandler(async (req: Request, res: Response) => {
    const subscription = await subscriptionService.upgradePlan(req.userId!, req.body.plan);
    res.json({ success: true, data: subscription });
  }),

  cancelSubscription: asyncHandler(async (req: Request, res: Response) => {
    const subscription = await subscriptionService.cancelSubscription(req.userId!);
    res.json({ success: true, data: subscription });
  }),
};
