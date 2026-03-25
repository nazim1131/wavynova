import { Subscription } from "../../models/Subscription.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { getPlanConfig } from "../../utils/planRules.js";
import { razorpayService } from "../payment/razorpay.service.js";
import { logger } from "../../config/logger.js";
import type { PlanSlug } from "../../constants/plan.js";

export class SubscriptionService {
  async getSubscription(userId: string) {
    return Subscription.findOne({ userId });
  }

  async createSubscription(userId: string, plan: PlanSlug) {
    const existing = await Subscription.findOne({ userId, status: "active" });
    if (existing) {
      throw ApiError.conflict("You already have an active subscription");
    }

    const planConfig = getPlanConfig(plan);

    // Validate that the Razorpay plan ID is configured
    if (!planConfig.razorpayPlanId) {
      throw ApiError.badRequest(
        `Plan "${plan}" is not yet available for subscription. Razorpay plan ID is not configured.`
      );
    }

    // Create Razorpay subscription
    const razorpaySubscription = await razorpayService.createSubscription(
      planConfig.razorpayPlanId,
      userId
    );

    const now = new Date();
    const periodEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 days

    const subscription = await Subscription.create({
      userId,
      plan,
      status: "active",
      razorpaySubscriptionId: razorpaySubscription.id,
      currentPeriodStart: now,
      currentPeriodEnd: periodEnd,
    });

    return {
      subscription,
      razorpaySubscriptionId: razorpaySubscription.id,
    };
  }

  /**
   * Activate a subscription after a successful payment verification.
   * Used when the payment controller confirms a subscription-purpose payment.
   */
  async activateFromPayment(userId: string, plan: PlanSlug, razorpaySubscriptionId: string) {
    // Check if already active
    const existing = await Subscription.findOne({ userId, status: "active" });
    if (existing) {
      // Already active – just update period
      existing.currentPeriodStart = new Date();
      existing.currentPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      await existing.save();
      return existing;
    }

    const now = new Date();
    const periodEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return Subscription.create({
      userId,
      plan,
      status: "active",
      razorpaySubscriptionId: razorpaySubscriptionId || "",
      currentPeriodStart: now,
      currentPeriodEnd: periodEnd,
    });
  }

  async upgradePlan(userId: string, newPlan: PlanSlug) {
    const subscription = await Subscription.findOne({ userId, status: "active" });
    if (!subscription) throw ApiError.notFound("No active subscription found");

    const currentPlanConfig = getPlanConfig(subscription.plan as PlanSlug);
    const newPlanConfig = getPlanConfig(newPlan);

    if (newPlanConfig.priceInPaise <= currentPlanConfig.priceInPaise) {
      throw ApiError.badRequest("New plan must be a higher tier");
    }

    // Validate that the new Razorpay plan ID is configured
    if (!newPlanConfig.razorpayPlanId) {
      throw ApiError.badRequest(
        `Plan "${newPlan}" is not yet available. Razorpay plan ID is not configured.`
      );
    }

    // Cancel old Razorpay subscription if it exists
    if (subscription.razorpaySubscriptionId) {
      try {
        await razorpayService.cancelSubscription(subscription.razorpaySubscriptionId);
        logger.info(`Cancelled old Razorpay subscription: ${subscription.razorpaySubscriptionId}`);
      } catch (error) {
        logger.error("Failed to cancel old Razorpay subscription during upgrade:", error);
        // Continue with upgrade even if cancellation fails
      }
    }

    // Create new Razorpay subscription for the upgraded plan
    const newRzpSubscription = await razorpayService.createSubscription(
      newPlanConfig.razorpayPlanId,
      userId
    );

    subscription.plan = newPlan;
    subscription.razorpaySubscriptionId = newRzpSubscription.id;
    await subscription.save();

    logger.info(`User ${userId} upgraded to plan "${newPlan}" (Razorpay: ${newRzpSubscription.id})`);

    return subscription;
  }

  async cancelSubscription(userId: string) {
    const subscription = await Subscription.findOne({ userId, status: "active" });
    if (!subscription) throw ApiError.notFound("No active subscription found");

    subscription.status = "cancelled";
    subscription.cancelledAt = new Date();
    await subscription.save();

    // Cancel on Razorpay if exists
    if (subscription.razorpaySubscriptionId) {
      await razorpayService
        .cancelSubscription(subscription.razorpaySubscriptionId)
        .catch((error) => {
          logger.error("Failed to cancel Razorpay subscription:", error);
        });
    }

    return subscription;
  }

  async handleWebhookEvent(event: string, payload: Record<string, any>) {
    const subscriptionId = payload?.subscription?.entity?.id;
    if (!subscriptionId) return;

    const subscription = await Subscription.findOne({
      razorpaySubscriptionId: subscriptionId,
    });

    if (!subscription) return;

    switch (event) {
      case "subscription.charged":
        subscription.status = "active";
        subscription.currentPeriodStart = new Date();
        subscription.currentPeriodEnd = new Date(
          Date.now() + 30 * 24 * 60 * 60 * 1000
        );
        break;
      case "subscription.cancelled":
      case "subscription.completed":
        subscription.status = "cancelled";
        subscription.cancelledAt = new Date();
        break;
      case "subscription.paused":
        subscription.status = "past_due";
        break;
      default:
        logger.warn(`Unhandled Razorpay webhook event: ${event}`);
        return;
    }

    await subscription.save();
  }

  /**
   * Expire overdue subscriptions whose period has ended.
   * Called periodically by the subscription expiry job.
   */
  async expireOverdueSubscriptions() {
    const result = await Subscription.updateMany(
      {
        status: "active",
        currentPeriodEnd: { $lte: new Date() },
      },
      {
        $set: { status: "expired" },
      }
    );

    if (result.modifiedCount > 0) {
      logger.info(`Expired ${result.modifiedCount} overdue subscriptions`);
    }

    return { expiredCount: result.modifiedCount };
  }
}

export const subscriptionService = new SubscriptionService();
