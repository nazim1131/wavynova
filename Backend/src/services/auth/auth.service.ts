import { User } from "../../models/User.model.js";
import { Profile } from "../../models/Profile.model.js";
import { hashPassword, comparePassword } from "../../utils/password.js";
import { generateTokenPair } from "../../utils/jwt.js";
import { ApiError } from "../../utils/ApiError.js";
import { generateProfileQrCode } from "../../utils/qrCode.js";
import { logger } from "../../config/logger.js";
import type { Role } from "../../constants/roles.js";

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  username: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface UserResponse {
  id: unknown;
  name: string;
  email: string;
  username: string;
  role: string;
  createdAt: Date;
}

export class AuthService {
  async register(input: RegisterInput) {
    const existingUser = await User.findOne({
      $or: [{ email: input.email }, { username: input.username }],
    });

    if (existingUser) {
      if (existingUser.email === input.email) {
        throw ApiError.conflict("Email already registered");
      }
      throw ApiError.conflict("Username already taken");
    }

    const hashedPassword = await hashPassword(input.password);

    const user = await User.create({
      name: input.name,
      email: input.email,
      password: hashedPassword,
      username: input.username,
    });

    const tokens = generateTokenPair({
      userId: user._id.toString(),
      role: user.role as Role,
    });

    // Store refresh token
    user.refreshToken = tokens.refreshToken;
    await user.save();

    // Auto-create profile with QR code
    try {
      const qrCodeUrl = await generateProfileQrCode(user.username);
      await Profile.create({
        userId: user._id,
        name: user.name,
        email: user.email,
        qrCodeUrl,
        isPublished: true,
      });
    } catch (error) {
      logger.error("Failed to auto-create profile during registration:", error);
      // Registration still succeeds; user can create profile later
    }

    const userResponse: UserResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      role: user.role,
      createdAt: user.createdAt,
    };

    return {
      user: userResponse,
      ...tokens,
    };
  }

  async login(input: LoginInput) {
    const user = await User.findOne({ email: input.email }).select("+password +refreshToken");

    if (!user) {
      throw ApiError.unauthorized("Invalid credentials");
    }

    const isPasswordValid = await comparePassword(input.password, user.password);
    if (!isPasswordValid) {
      throw ApiError.unauthorized("Invalid credentials");
    }

    const tokens = generateTokenPair({
      userId: user._id.toString(),
      role: user.role as Role,
    });

    user.refreshToken = tokens.refreshToken;
    await user.save();

    const userResponse: UserResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      role: user.role,
      createdAt: user.createdAt,
    };

    return {
      user: userResponse,
      ...tokens,
    };
  }

  async logout(userId: string) {
    await User.findByIdAndUpdate(userId, { refreshToken: "" });
  }

  async getMe(userId: string) {
    const user = await User.findById(userId);
    if (!user) throw ApiError.notFound("User not found");

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      role: user.role,
      createdAt: user.createdAt,
    };
  }
}

export const authService = new AuthService();
