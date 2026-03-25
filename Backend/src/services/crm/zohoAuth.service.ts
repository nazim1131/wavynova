import { getZohoAccessToken } from "../../integrations/zoho/zohoClient.js";
import { logger } from "../../config/logger.js";
import { env } from "../../config/env.js";

/**
 * Manages Zoho OAuth token lifecycle.
 * The token is auto-managed in zohoClient.ts, but this service
 * provides an explicit entry point for pre-warming and diagnostics.
 */
export class ZohoAuthService {
  async ensureAuthenticated(): Promise<boolean> {
    try {
      await getZohoAccessToken();
      return true;
    } catch (error) {
      logger.error("Zoho authentication failed:", error);
      return false;
    }
  }

  getConfig() {
    return {
      clientId: env.ZOHO_CLIENT_ID.slice(0, 8) + "…",
      baseUrl: env.ZOHO_BASE_URL,
      hasRefreshToken: !!env.ZOHO_REFRESH_TOKEN,
    };
  }
}

export const zohoAuthService = new ZohoAuthService();
