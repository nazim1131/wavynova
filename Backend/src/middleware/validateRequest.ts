import type { Request, Response, NextFunction } from "express";
import type { z } from "zod/v4";
import { ApiError } from "../utils/ApiError.js";

type RequestLocation = "body" | "query" | "params";

/**
 * Validates request data against a Zod schema.
 */
export function validateRequest(schema: z.ZodType, location: RequestLocation = "body") {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[location]);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));

      throw ApiError.badRequest(
        `Validation failed: ${errors.map((e) => `${e.path ? e.path + ': ' : ''}${e.message}`).join(", ")}`
      );
    }

    // Replace with cleaned data
    (req as any)[location] = result.data;
    next();
  };
}
