import { razorpayClient } from "../../integrations/razorpay/razorpayClient.js";
import { logger } from "../../config/logger.js";

export class RazorpayService {
  async createOrder(amount: number, currency = "INR", receipt?: string) {
    const order = await razorpayClient.orders.create({
      amount,
      currency,
      receipt: receipt ?? `receipt_${Date.now()}`,
    });

    logger.info(`Razorpay order created: ${order.id}`);
    return order;
  }

  async createSubscription(planId: string, userId: string) {
    const subscription = await (razorpayClient as any).subscriptions.create({
      plan_id: planId,
      customer_notify: 1,
      total_count: 12,
      notes: { userId },
    });

    logger.info(`Razorpay subscription created: ${subscription.id}`);
    return subscription;
  }

  async cancelSubscription(subscriptionId: string) {
    const result = await (razorpayClient as any).subscriptions.cancel(subscriptionId);
    logger.info(`Razorpay subscription cancelled: ${subscriptionId}`);
    return result;
  }

  async fetchPayment(paymentId: string) {
    return razorpayClient.payments.fetch(paymentId);
  }
}

export const razorpayService = new RazorpayService();
