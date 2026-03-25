import cron from "node-cron";
import { Subscription } from "../models/Subscription.model.js";
import { User } from "../models/User.model.js";
import { emailService } from "../services/email/email.service.js";
import { logger } from "../config/logger.js";

export function startSubscriptionExpiryJob(): void {
  // Run every day at midnight
  cron.schedule("0 0 * * *", async () => {
    logger.info("Running daily subscription expiry and reminder job");
    try {
      const activeSubscriptions = await Subscription.find({ status: "active" });
      const now = new Date();
      
      let expiredCount = 0;
      let reminderCount = 0;

      for (const sub of activeSubscriptions) {
        const endDate = new Date(sub.endDate || sub.currentPeriodEnd);
        
        // 1. Check expiration
        if (endDate < now) {
          sub.status = "expired";
          await sub.save();
          expiredCount++;
          continue; // skip sending reminder if it just expired
        }
        
        // 2. Calculate days left for reminders
        const msLeft = endDate.getTime() - now.getTime();
        const daysLeft = Math.ceil(msLeft / (1000 * 60 * 60 * 24));
        
        // We want to send reminders on 7, 3, 1, and 0 days before expiry
        const targetDays = [7, 3, 1, 0];
        
        if (targetDays.includes(daysLeft)) {
          // Check if we already sent this specific reminder
          if (!sub.remindersSent.includes(daysLeft)) {
            const user = await User.findById(sub.userId);
            if (user) {
              const dateStr = endDate.toLocaleDateString();
              await emailService.sendSubscriptionReminder(user.email, user.name, dateStr, daysLeft);
              
              sub.remindersSent.push(daysLeft);
              await sub.save();
              reminderCount++;
            }
          }
        }
        
        // Clean up remindersSent if we somehow entered a new billing cycle
        if (daysLeft > 7 && sub.remindersSent.length > 0) {
          sub.remindersSent = [];
          await sub.save();
        }
      }
      
      logger.info(`Subscription job complete. Expired: ${expiredCount}, Reminders sent: ${reminderCount}`);
    } catch (error) {
      logger.error("Subscription expiry job failed:", error);
    }
  });
  
  logger.info("Subscription expiry & reminder cron job scheduled (0 0 * * *)");
}
