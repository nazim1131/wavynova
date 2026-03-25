import { Lead } from "../../models/Lead.model.js";
import { Profile } from "../../models/Profile.model.js";
import { Subscription } from "../../models/Subscription.model.js";
import { ApiError } from "../../utils/ApiError.js";
import { canCaptureLeads, calculateLeadExpiry, hasCrmIntegration, getMaxLeadsPerMonth } from "../../utils/planRules.js";
import { zohoLeadService } from "../crm/zohoLead.service.js";
import {
  getPaginationFromQuery,
  buildPaginatedResult,
} from "../../utils/pagination.js";
import type { Request } from "express";
import type { PlanSlug } from "../../constants/plan.js";

interface CreateLeadInput {
  profileId: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone?: string;
}

export class LeadService {
  async createLead(input: CreateLeadInput) {
    const profile = await Profile.findById(input.profileId);
    if (!profile) throw ApiError.notFound("Profile not found");

    const subscription = await Subscription.findOne({
      userId: profile.userId,
      status: "active",
    });

    if (!subscription || !canCaptureLeads(subscription.plan as PlanSlug)) {
      throw ApiError.forbidden("Lead capture is not available on this plan");
    }

    // Duplicate lead prevention: same visitor + same profile within 24 hours
    const duplicateWindow = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const existingLead = await Lead.findOne({
      profileId: input.profileId,
      visitorEmail: input.visitorEmail.toLowerCase(),
      createdAt: { $gte: duplicateWindow },
    });

    if (existingLead) {
      return existingLead; // Return existing lead instead of creating a duplicate
    }

    // Lead count limit check
    const maxLeads = getMaxLeadsPerMonth(subscription.plan as PlanSlug);
    if (maxLeads !== null) {
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);

      const leadCount = await Lead.countDocuments({
        ownerId: profile.userId,
        createdAt: { $gte: startOfMonth },
      });

      if (leadCount >= maxLeads) {
        throw ApiError.forbidden(
          `Monthly lead limit reached (${maxLeads}). Upgrade your plan for more leads.`
        );
      }
    }

    const expiresAt = calculateLeadExpiry(subscription.plan as PlanSlug);

    const lead = await Lead.create({
      profileId: input.profileId,
      ownerId: profile.userId,
      visitorName: input.visitorName,
      visitorEmail: input.visitorEmail,
      visitorPhone: input.visitorPhone ?? "",
      ...(expiresAt && { expiresAt }),
    });

    // If CRM integration is enabled, push to Zoho asynchronously
    if (hasCrmIntegration(subscription.plan as PlanSlug)) {
      zohoLeadService
        .pushLead(lead)
        .catch(() => {
          // Errors are logged and tracked in ZohoSyncLog; lead is still saved
        });
    }

    return lead;
  }

  async getLeadsForUser(userId: string, req: Request) {
    const { page, limit, skip } = getPaginationFromQuery(req);

    const [leads, total] = await Promise.all([
      Lead.find({ ownerId: userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Lead.countDocuments({ ownerId: userId }),
    ]);

    return buildPaginatedResult(leads, total, { page, limit, skip });
  }

  async deleteLead(leadId: string, userId: string) {
    const lead = await Lead.findOne({ _id: leadId, ownerId: userId });
    if (!lead) throw ApiError.notFound("Lead not found");

    // Clean up Zoho CRM entry if it was synced
    if (lead.zohoLeadId) {
      zohoLeadService.deleteLead(lead.zohoLeadId).catch(() => {
        // Logged inside zohoLeadService; local deletion still succeeds
      });
    }

    await lead.deleteOne();
    return { message: "Lead deleted successfully" };
  }
}

export const leadService = new LeadService();
