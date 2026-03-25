import { PLAN_CONFIGS, type PlanSlug } from "../constants/plan.js";
import { ApiError } from "./ApiError.js";

export function getPlanConfig(slug: PlanSlug) {
  const config = PLAN_CONFIGS[slug];
  if (!config) {
    throw ApiError.badRequest(`Invalid plan: ${slug}`);
  }
  return config;
}

export function canCaptureLeads(planSlug: PlanSlug): boolean {
  return getPlanConfig(planSlug).leadCapture;
}

export function hasCrmIntegration(planSlug: PlanSlug): boolean {
  return getPlanConfig(planSlug).crmIntegration;
}

export function getLeadRetentionHours(planSlug: PlanSlug): number | null {
  return getPlanConfig(planSlug).leadRetentionHours;
}

export function getMaxLeadsPerMonth(planSlug: PlanSlug): number | null {
  return getPlanConfig(planSlug).maxLeadsPerMonth;
}

export function getMaxProfileUpdates(planSlug: PlanSlug): number | null {
  return getPlanConfig(planSlug).maxProfileUpdates;
}

/**
 * Calculates the lead `expiresAt` timestamp based on the plan.
 * Returns `undefined` for permanent storage (enterprise plan).
 */
export function calculateLeadExpiry(planSlug: PlanSlug): Date | undefined {
  const hours = getLeadRetentionHours(planSlug);
  if (hours === null) return undefined;
  return new Date(Date.now() + hours * 60 * 60 * 1000);
}
