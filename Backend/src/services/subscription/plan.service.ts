import { PLAN_CONFIGS, type PlanSlug } from "../../constants/plan.js";

export class PlanService {
  getAllPlans() {
    return Object.values(PLAN_CONFIGS).map((plan) => ({
      slug: plan.slug,
      name: plan.name,
      price: plan.displayPrice,
      priceInPaise: plan.priceInPaise,
      features: {
        leadCapture: plan.leadCapture,
        crmIntegration: plan.crmIntegration,
        leadRetention: plan.leadRetentionHours
          ? `${plan.leadRetentionHours} hours`
          : "Permanent",
      },
    }));
  }

  getPlan(slug: PlanSlug) {
    const plan = PLAN_CONFIGS[slug];
    return plan
      ? {
          slug: plan.slug,
          name: plan.name,
          price: plan.displayPrice,
          priceInPaise: plan.priceInPaise,
          features: {
            leadCapture: plan.leadCapture,
            crmIntegration: plan.crmIntegration,
            leadRetention: plan.leadRetentionHours
              ? `${plan.leadRetentionHours} hours`
              : "Permanent",
          },
        }
      : null;
  }
}

export const planService = new PlanService();
