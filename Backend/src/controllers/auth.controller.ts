import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { authService } from "../services/auth/auth.service.js";
import { tokenService } from "../services/auth/token.service.js";

export const setAuthCookies = (res: Response, tokens: any) => {
  const isProd = process.env.NODE_ENV === "production";
  
  res.cookie("accessToken", tokens.accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    maxAge: 15 * 60 * 1000, // 15 mins
  });
  
  res.cookie("refreshToken", tokens.refreshToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

export const authController = {
  register: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.register(req.body);
    setAuthCookies(res, result);
    res.status(201).json({ success: true, data: result.user }); // Don't leak tokens into JSON payload
  }),

  login: asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.login(req.body);
    setAuthCookies(res, result);
    res.json({ success: true, data: result.user });
  }),

  logout: asyncHandler(async (req: Request, res: Response) => {
    await authService.logout(req.userId!);
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    res.json({ success: true, message: "Logged out successfully" });
  }),

  refreshToken: asyncHandler(async (req: Request, res: Response) => {
    const token = req.cookies?.refreshToken || req.body.refreshToken;
    const tokens = await tokenService.refreshTokens(token);
    setAuthCookies(res, tokens);
    res.json({ success: true });
  }),

  getMe: asyncHandler(async (req: Request, res: Response) => {
    const user = await authService.getMe(req.userId!);
    res.json({ success: true, data: user });
  }),
};
