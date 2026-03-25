import { getZohoClient } from "../../integrations/zoho/zohoClient.js";
import { Lead } from "../../models/Lead.model.js";
import { ZohoSyncLog } from "../../models/ZohoSyncLog.model.js";
import { ZOHO_MODULES, ZOHO_LEAD_FIELDS } from "../../constants/zoho.js";
import { logger } from "../../config/logger.js";
import type { ILead } from "../../interfaces/ILead.js";

export class ZohoLeadService {
  async pushLead(lead: ILead) {
    try {
      const client = await getZohoClient();

      const zohoData = {
        data: [
          {
            [ZOHO_LEAD_FIELDS.FIRST_NAME]: lead.visitorName.split(" ")[0] ?? lead.visitorName,
            [ZOHO_LEAD_FIELDS.LAST_NAME]: lead.visitorName.split(" ").slice(1).join(" ") || "—",
            [ZOHO_LEAD_FIELDS.EMAIL]: lead.visitorEmail,
            [ZOHO_LEAD_FIELDS.PHONE]: lead.visitorPhone ?? "",
            [ZOHO_LEAD_FIELDS.LEAD_SOURCE]: "NFC Digital Card",
            [ZOHO_LEAD_FIELDS.DESCRIPTION]: `Lead captured from WavyNova digital card (Profile ID: ${lead.profileId})`,
          },
        ],
      };

      const response = await client.post(`/${ZOHO_MODULES.LEADS}`, zohoData);
      const zohoLeadId = response.data?.data?.[0]?.details?.id;

      // Update lead with Zoho ID
      await Lead.findByIdAndUpdate(lead._id, {
        zohoLeadId: zohoLeadId ?? "",
        syncStatus: "synced",
        syncAttempts: lead.syncAttempts + 1,
        lastSyncError: "",
      });

      // Log sync success
      await ZohoSyncLog.create({
        leadId: lead._id,
        action: "create",
        status: "success",
        zohoResponse: response.data,
      });

      logger.info(`Lead ${lead._id} synced to Zoho CRM (ID: ${zohoLeadId})`);
      return zohoLeadId;
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message ?? error.message ?? "Unknown error";

      // Update lead with failure
      await Lead.findByIdAndUpdate(lead._id, {
        syncStatus: "failed",
        syncAttempts: lead.syncAttempts + 1,
        lastSyncError: errorMessage,
      });

      // Log sync failure
      await ZohoSyncLog.create({
        leadId: lead._id,
        action: "create",
        status: "failed",
        errorMessage,
      });

      logger.error(`Failed to sync lead ${lead._id} to Zoho:`, errorMessage);
      throw error;
    }
  }

  /**
   * Deletes a lead from Zoho CRM by its Zoho Lead ID.
   */
  async deleteLead(zohoLeadId: string) {
    try {
      const client = await getZohoClient();
      await client.delete(`/${ZOHO_MODULES.LEADS}`, {
        params: { ids: zohoLeadId },
      });

      logger.info(`Zoho lead deleted: ${zohoLeadId}`);
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message ?? error.message ?? "Unknown error";
      logger.error(`Failed to delete Zoho lead ${zohoLeadId}:`, errorMessage);
      // Don't throw – local deletion should succeed even if Zoho cleanup fails
    }
  }

  async retryFailedLeads(maxAttempts = 5) {
    const failedLeads = await Lead.find({
      syncStatus: "failed",
      syncAttempts: { $lt: maxAttempts },
    }).limit(50);

    logger.info(`Retrying ${failedLeads.length} failed lead syncs`);

    const results = await Promise.allSettled(failedLeads.map((lead) => this.pushLead(lead)));

    const succeeded = results.filter((r) => r.status === "fulfilled").length;
    const failed = results.filter((r) => r.status === "rejected").length;

    logger.info(`Zoho retry results: ${succeeded} succeeded, ${failed} failed`);
    return { succeeded, failed };
  }
}

export const zohoLeadService = new ZohoLeadService();
