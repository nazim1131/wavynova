import { User } from "../../models/User.model.js";
import { verifyRefreshToken, generateTokenPair } from "../../utils/jwt.js";
import { ApiError } from "../../utils/ApiError.js";
import type { Role } from "../../constants/roles.js";

export class TokenService {
  async refreshTokens(refreshToken: string) {
    let payload;

    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw ApiError.unauthorized("Invalid or expired refresh token");
    }

    const user = await User.findById(payload.userId).select("+refreshToken");

    if (!user || user.refreshToken !== refreshToken) {
      throw ApiError.unauthorized("Refresh token has been revoked");
    }

    const tokens = generateTokenPair({
      userId: user._id.toString(),
      role: user.role as Role,
    });

    user.refreshToken = tokens.refreshToken;
    await user.save();

    return tokens;
  }
}

export const tokenService = new TokenService();
