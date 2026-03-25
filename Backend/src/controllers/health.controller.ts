import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";

export const healthController = {
  check: asyncHandler(async (_req: Request, res: Response) => {
    res.json({
      success: true,
      message: "WavyNova API is running",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  }),
};
