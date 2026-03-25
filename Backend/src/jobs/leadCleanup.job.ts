import { leadTTLService } from "../services/lead/leadTTL.service.js";
import { logger } from "../config/logger.js";

const CLEANUP_INTERVAL_MS = 30 * 60 * 1000; // Every 30 minutes

export function startLeadCleanupJob(): void {
  logger.info("Lead cleanup job scheduled (every 30 minutes)");

  setInterval(async () => {
    try {
      const result = await leadTTLService.cleanupExpiredLeads();
      if (result.deletedCount > 0) {
        logger.info(`Lead cleanup job: ${result.deletedCount} expired leads removed`);
      }
    } catch (error) {
      logger.error("Lead cleanup job failed:", error);
    }
  }, CLEANUP_INTERVAL_MS);
}
