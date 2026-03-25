import type { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

/**
 * Verifies the Razorpay webhook signature to ensure authenticity.
 * Uses the raw request body buffer for accurate HMAC computation.
 */
export function razorpayWebhookGuard(req: Request, _res: Response, next: NextFunction): void {
  const signature = req.headers["x-razorpay-signature"] as string | undefined;

  if (!signature) {
    throw ApiError.unauthorized("Missing Razorpay signature header");
  }

  // Use the raw body buffer captured by the express.json verify callback
  const body = req.rawBody;
  if (!body) {
    throw ApiError.badRequest("Missing raw request body for signature verification");
  }

  const expectedSignature = crypto
    .createHmac("sha256", env.RAZORPAY_WEBHOOK_SECRET)
    .update(body)
    .digest("hex");

  if (signature !== expectedSignature) {
    throw ApiError.unauthorized("Invalid Razorpay webhook signature");
  }

  next();
}
