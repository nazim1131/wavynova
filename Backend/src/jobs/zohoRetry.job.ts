import { zohoLeadService } from "../services/crm/zohoLead.service.js";
import { logger } from "../config/logger.js";

const RETRY_INTERVAL_MS = 15 * 60 * 1000; // Every 15 minutes

export function startZohoRetryJob(): void {
  logger.info("Zoho retry job scheduled (every 15 minutes)");

  setInterval(async () => {
    try {
      const result = await zohoLeadService.retryFailedLeads();
      if (result.succeeded > 0 || result.failed > 0) {
        logger.info(`Zoho retry job: ${result.succeeded} synced, ${result.failed} still failing`);
      }
    } catch (error) {
      logger.error("Zoho retry job failed:", error);
    }
  }, RETRY_INTERVAL_MS);
}
