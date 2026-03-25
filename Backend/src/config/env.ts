import { z } from "zod/v4";
import "dotenv/config";

const envSchema = z.object({
  // ── App ──────────────────────────────────────
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().positive().default(5000),
  CORS_ORIGIN: z.string().min(1).default("http://localhost:3000"),

  // ── Database ─────────────────────────────────
  MONGODB_URI: z.string().min(1),

  // ── JWT ──────────────────────────────────────
  JWT_ACCESS_SECRET: z.string().min(8),
  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_SECRET: z.string().min(8),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),

  // ── Razorpay ─────────────────────────────────
  RAZORPAY_KEY_ID: z.string().min(1),
  RAZORPAY_KEY_SECRET: z.string().min(1),
  RAZORPAY_WEBHOOK_SECRET: z.string().min(1),

  // ── Zoho CRM ─────────────────────────────────
  ZOHO_CLIENT_ID: z.string().min(1),
  ZOHO_CLIENT_SECRET: z.string().min(1),
  ZOHO_REFRESH_TOKEN: z.string().min(1),
  ZOHO_BASE_URL: z.string().url().default("https://www.zohoapis.com"),

  // ── AI Chatbot ───────────────────────────────
  AI_PROVIDER: z.enum(["openai", "groq"]).default("openai"),
  OPENAI_API_KEY: z.string().optional(),
  GROQ_API_KEY: z.string().optional(),

  // ── Public URLs ──────────────────────────────
  PUBLIC_FRONTEND_URL: z.string().url().default("http://localhost:3000"),
  PUBLIC_PROFILE_BASE_URL: z.string().url().default("http://localhost:3000/p"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌  Invalid environment variables:\n", parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;
