import type { Request, Response, NextFunction } from "express";
import type { Role } from "../constants/roles.js";
import { ApiError } from "../utils/ApiError.js";

/**
 * Ensures the authenticated user has one of the specified roles.
 */
export function roleMiddleware(...allowedRoles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.userRole || !allowedRoles.includes(req.userRole as Role)) {
      throw ApiError.forbidden("You do not have permission to access this resource");
    }
    next();
  };
}
