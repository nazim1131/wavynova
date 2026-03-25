/**
 * Global Constants
 */

export const API_ROUTES = {
  AUTH_LOGIN: "/auth/login",
  AUTH_REGISTER: "/auth/signup",
  AUTH_ME: "/auth/me",
  AUTH_FORGOT_PASSWORD: "/auth/forgot-password",
  AUTH_RESET_PASSWORD: "/auth/reset-password",
  PROFILE: "/profile",
  LEADS: "/leads",
  SUBSCRIPTIONS: "/subscriptions",
  CARD_ORDERS: "/card-orders",
  PAYMENTS: "/payments",
  CONTACT: "/contact",
};

export const STORAGE_KEYS = {
  TOKEN: "wavynova_token",
  THEME: "wavynova_theme",
};

export const SUBSCRIPTION_PLANS = {
  FREE: "free",
  PRO: "pro",
  TEAM: "team",
};

export const CARD_STATUSES = {
  PENDING: "pending",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
};
