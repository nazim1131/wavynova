import { connectDatabase } from "../config/db.js";
import { logger } from "../config/logger.js";

export async function mongoLoader(): Promise<void> {
  await connectDatabase();
  logger.info("MongoDB loader complete");
}
