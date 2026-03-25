import { Lead } from "../../models/Lead.model.js";
import { logger } from "../../config/logger.js";

/**
 * Manually cleans up expired leads.
 * MongoDB's TTL index handles automatic deletion, but this
 * serves as a fallback and for bulk administrative cleanup.
 */
export class LeadTTLService {
  async cleanupExpiredLeads() {
    const result = await Lead.deleteMany({
      expiresAt: { $lte: new Date() },
    });

    if (result.deletedCount > 0) {
      logger.info(`Cleaned up ${result.deletedCount} expired leads`);
    }

    return { deletedCount: result.deletedCount };
  }
}

export const leadTTLService = new LeadTTLService();
