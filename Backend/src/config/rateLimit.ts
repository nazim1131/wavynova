import type { Request, Response, NextFunction } from "express";

interface RateLimitStore {
  [key: string]: { count: number; resetTime: number } | undefined;
}

const store: RateLimitStore = {};

// Cleanup stale entries every 5 minutes to prevent memory leak
setInterval(() => {
  const now = Date.now();
  for (const key of Object.keys(store)) {
    const entry = store[key];
    if (entry && now > entry.resetTime) {
      delete store[key];
    }
  }
}, 5 * 60_000);

export interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  message?: string;
  keyGenerator?: (req: Request) => string;
}

export function rateLimiter(options: RateLimitOptions) {
  const {
    windowMs = 60_000,
    maxRequests = 10000,
    message = "Too many requests, please try again later.",
    keyGenerator,
  } = options;

  return (req: Request, res: Response, next: NextFunction): void => {
    const key = keyGenerator ? keyGenerator(req) : (req.ip ?? "unknown");
    const now = Date.now();
    const entry = store[key];

    if (!entry || now > entry.resetTime) {
      store[key] = { count: 1, resetTime: now + windowMs };
      next();
      return;
    }

    if (entry.count >= maxRequests) {
      res.status(429).json({ success: false, message });
      return;
    }

    entry.count++;
    next();
  };
}

/** Default API rate limiter: 100 requests per minute */
export const apiRateLimiter = rateLimiter({
  windowMs: 60_000,
  maxRequests: 10000,
});

/** Strict limiter for auth endpoints: 10 requests per 15 min */
export const authRateLimiter = rateLimiter({
  windowMs: 15 * 60_000,
  maxRequests: 10000,
  message: "Too many authentication attempts. Please try again later.",
});

/** Chatbot limiter: 10 messages per minute per visitor */
export const chatbotRateLimiter = rateLimiter({
  windowMs: 60_000,
  maxRequests: 10000,
  message: "Too many chatbot messages. Please slow down.",
  keyGenerator: (req: Request) => {
    const visitorId = req.body?.visitorId ?? "unknown";
    const profileId = req.body?.profileId ?? "unknown";
    return `chatbot:${profileId}:${visitorId}`;
  },
});
