import app from "./app.js";
import { env } from "./config/env.js";
import { mongoLoader } from "./loaders/mongoLoader.js";
import { startLeadCleanupJob } from "./jobs/leadCleanup.job.js";
import { startZohoRetryJob } from "./jobs/zohoRetry.job.js";
import { startSubscriptionExpiryJob } from "./jobs/subscriptionExpiry.job.js";
import { logger } from "./config/logger.js";

async function bootstrap(): Promise<void> {
  // ── 1. Connect to MongoDB ───────────────────
  await mongoLoader();

  // ── 2. Start background jobs ────────────────
  startLeadCleanupJob();
  startZohoRetryJob();
  startSubscriptionExpiryJob();

  // ── 3. Start HTTP server ────────────────────
  app.listen(env.PORT, () => {
    logger.info(`🚀  WavyNova API running on port ${env.PORT} [${env.NODE_ENV}]`);
    logger.info(`📡  API base: http://localhost:${env.PORT}/api`);
    logger.info(`🏥  Health: http://localhost:${env.PORT}/api/health`);
  });
}

bootstrap().catch((error) => {
  logger.error("Failed to start server:", error);
  process.exit(1);
});
