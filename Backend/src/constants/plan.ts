export const PLANS = {
  STARTER: "starter",
  PROFESSIONAL: "professional",
  ENTERPRISE: "enterprise",
} as const;

export type PlanSlug = (typeof PLANS)[keyof typeof PLANS];

export interface PlanConfig {
  slug: PlanSlug;
  name: string;
  priceInPaise: number;
  displayPrice: string;
  leadCapture: boolean;
  crmIntegration: boolean;
  leadRetentionHours: number | null; // null = permanent
  maxLeadsPerMonth: number | null; // null = unlimited
  maxProfileUpdates: number | null; // null = unlimited
  razorpayPlanId: string; // set from Razorpay dashboard
}

export const PLAN_CONFIGS: Record<PlanSlug, PlanConfig> = {
  [PLANS.STARTER]: {
    slug: PLANS.STARTER,
    name: "Starter",
    priceInPaise: 19900,
    displayPrice: "₹199",
    leadCapture: false,
    crmIntegration: false,
    leadRetentionHours: null,
    maxLeadsPerMonth: null,
    maxProfileUpdates: 20,
    razorpayPlanId: "",
  },
  [PLANS.PROFESSIONAL]: {
    slug: PLANS.PROFESSIONAL,
    name: "Professional",
    priceInPaise: 29900,
    displayPrice: "₹299",
    leadCapture: true,
    crmIntegration: false,
    leadRetentionHours: 6,
    maxLeadsPerMonth: 100,
    maxProfileUpdates: null,
    razorpayPlanId: "",
  },
  [PLANS.ENTERPRISE]: {
    slug: PLANS.ENTERPRISE,
    name: "Enterprise",
    priceInPaise: 49900,
    displayPrice: "₹499",
    leadCapture: true,
    crmIntegration: true,
    leadRetentionHours: null,
    maxLeadsPerMonth: null,
    maxProfileUpdates: null,
    razorpayPlanId: "",
  },
};
