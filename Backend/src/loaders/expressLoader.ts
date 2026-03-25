import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { corsOptions } from "../config/cors.js";
import { apiRateLimiter } from "../config/rateLimit.js";
import routes from "../routes/index.js";
import { errorHandler } from "../middleware/errorHandler.js";
import { notFoundHandler } from "../middleware/notFoundHandler.js";
import { logger } from "../config/logger.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Extend Express Request to carry the raw body for webhook verification
declare global {
  namespace Express {
    interface Request {
      rawBody?: Buffer;
    }
  }
}

export function expressLoader(app: express.Application): void {
  app.use(cookieParser());
  // ── Body parsing ─────────────────────────────
  // Store raw body for webhook signature verification
  app.use(
    express.json({
      limit: "10mb",
      verify: (req: express.Request, _res, buf) => {
        // Only store raw body for webhook routes
        if (req.originalUrl?.includes("/payments/webhook")) {
          req.rawBody = buf;
        }
      },
    })
  );
  app.use(express.urlencoded({ extended: true }));

  // ── CORS ─────────────────────────────────────
  app.use(cors(corsOptions));

  // ── Global rate limiter ──────────────────────
  app.use(apiRateLimiter);

  // ── API routes ───────────────────────────────
  app.use("/api", routes);

  // ── Static Files ─────────────────────────────
  app.use("/uploads", express.static(path.join(__dirname, "../../public/uploads")));

  // ── 404 fallback ─────────────────────────────
  app.use(notFoundHandler);

  // ── Error handler (must be last) ─────────────
  app.use(errorHandler);

  logger.info("Express loader complete");
}
