import { Request, Response, NextFunction } from "express";
import passport from "passport";
import bcrypt from "bcryptjs";

import { env } from "@/config/env.js";
import { authService, type SafeUser } from "./auth.service.js";
import generateOtp from "@/utils/otp.js";
import mailer from "@/utils/mailer.js";
import { accessCookieOptions, clearCookieOptions, refreshCookieOptions } from "@/utils/cookies.js";
import {
  REFRESH_TTL_MS,
  generateAccessToken,
  generateRawRefreshToken,
  generateRefreshToken,
  hashRefreshToken,
  readRefreshToken,
} from "@/utils/token.js";
import type {
  LoginInput,
  ResendOtpInput,
  SignupInput,
  VerifyOtpInput,
} from "./auth.schema.js";

const OTP_TTL_MS = 10 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;
const BCRYPT_ROUNDS = 10;

const sendOtpEmail = async (to: string, otp: string) => {
  try {
    if (env.NODE_ENV === "development") console.log(`[dev] OTP for ${to}: ${otp}`);
    await mailer.sendMail({
      from: env.EMAIL_USER,
      to,
      subject: "Your OTP Code",
      text: `Your OTP is ${otp} for completing your registration. It will expire in 10 minutes.`,
    });
  } catch (err) {
    console.error(
      "Error sending OTP email:",
      err instanceof Error ? err.message : err,
    );
  }
};

export const signupUser = async (req: Request, res: Response) => {
  const { username, email, password, fullname } = req.body as SignupInput;

  const existingUser = await authService.getUserByUsername(username);

  if (existingUser) {
    const suggestion = username + Math.floor(Math.random() * 1000);
    return res.status(400).json({
      message: "Username already exists",
      suggestion,
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const otp = generateOtp();
    const hashedOtp = await bcrypt.hash(otp, BCRYPT_ROUNDS);

    await authService.invalidateUser(username);

    const result = await authService.createPendingUser({
      username,
      email,
      password: hashedPassword,
      otp: hashedOtp,
      expire: new Date(Date.now() + OTP_TTL_MS),
      fullname,
    });

    const { password: _password, otp: _otp, ...safeUser } = result;

    await sendOtpEmail(email, otp);

    return res.status(201).json({
      message: "User registered successfully",
      user: safeUser,
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Error registering user:", err.message);
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const verifyOtp = async (req: Request, res: Response) => {
  const { username, otp } = req.body as VerifyOtpInput;

  const pendingUser = await authService.getValidPendingUser(username);
  if (!pendingUser) {
    return res
      .status(404)
      .json({ message: "Pending user not found or not valid" });
  }

  if (pendingUser.expire <= new Date()) {
    await authService.invalidateUser(username);
    return res
      .status(400)
      .json({ message: "OTP has expired! Please register again." });
  }

  if (pendingUser.attempts >= OTP_MAX_ATTEMPTS) {
    await authService.invalidateUser(username);
    return res.status(400).json({
      message:
        "You have tried more than 5 times, OTP is invalid. Please register again.",
    });
  }

  const isOtpValid = await bcrypt.compare(otp, pendingUser.otp);

  if (!isOtpValid) {
    const attemptRecorded = await authService.incrementAttempt(
      pendingUser.id,
      OTP_MAX_ATTEMPTS,
    );

    if (!attemptRecorded || pendingUser.attempts + 1 >= OTP_MAX_ATTEMPTS) {
      await authService.invalidateUser(username);
      return res.status(400).json({
        message: "OTP is invalid. Please register again.",
      });
    }

    return res.status(400).json({ message: "Incorrect OTP! Try again." });
  }

  await authService.createUser({
    username: pendingUser.username,
    email: pendingUser.email,
    password: pendingUser.password,
    name: pendingUser.fullname,
  });

  await authService.invalidateUser(username);

  return res.status(200).json({ message: "OTP verified successfully" });
};

export const resendOtp = async (req: Request, res: Response) => {
  const { username } = req.body as ResendOtpInput;

  const pendingUser = await authService.getValidPendingUser(username);
  if (!pendingUser) {
    return res
      .status(404)
      .json({ message: "Pending user not found or not valid" });
  }

  const otp = generateOtp();
  const hashedOtp = await bcrypt.hash(otp, BCRYPT_ROUNDS);

  // Attempts are kept on purpose, so resending does not reset the 5-try limit.
  await authService.changeOtp(
    username,
    hashedOtp,
    new Date(Date.now() + OTP_TTL_MS),
  );

  await sendOtpEmail(pendingUser.email, otp);

  return res.json({ message: "OTP resent" });
};

export const loginController = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  passport.authenticate(
    "local",
    { session: false },
    async (err: unknown, user: SafeUser | false) => {
      if (err) return next(err);

      if (!user) {
        return res.status(401).json({ message: "Invalid username or password" });
      }

      const rawRefreshToken = generateRawRefreshToken();

      await authService.createRefreshToken({
        userid: user.id,
        token: hashRefreshToken(rawRefreshToken),
        expiresat: new Date(Date.now() + REFRESH_TTL_MS),
      });

      res.cookie("token", generateAccessToken(user.id), accessCookieOptions);
      res.cookie(
        "refreshToken",
        generateRefreshToken(rawRefreshToken),
        refreshCookieOptions,
      );
      return res.json({
        success: true,
        user: { id: user.id, name: user.username },
      });
    },
  )(req, res, next);
};

export const refreshController = async (req: Request, res: Response) => {
  const cookieValue: unknown = req.cookies?.refreshToken;

  if (typeof cookieValue !== "string" || !cookieValue) {
    return res.status(401).json({ error: "No refresh token" });
  }

  const rawToken = readRefreshToken(cookieValue);
  if (!rawToken) {
    return res.status(401).json({ error: "Refresh token expired or invalid" });
  }

  const tokenHash = hashRefreshToken(rawToken);
  const dbToken = await authService.getRefreshTokenByHash(tokenHash);

  if (!dbToken || dbToken.expiresat <= new Date()) {
    return res.status(401).json({ error: "Invalid refresh token" });
  }

  // Claim the old token atomically. If it was already revoked (or another
  // request just rotated it), treat it as reuse and end every session.
  const claimed = dbToken.revoked ? 0 : await authService.revokeToken(tokenHash);
  if (claimed === 0) {
    await authService.revokeAllUserTokens(dbToken.userid);
    return res.status(401).json({ error: "Refresh token revoked" });
  }

  const newRawToken = generateRawRefreshToken();
  const newTokenHash = hashRefreshToken(newRawToken);

  await authService.createRefreshToken({
    userid: dbToken.userid,
    token: newTokenHash,
    expiresat: new Date(Date.now() + REFRESH_TTL_MS),
  });
  await authService.replaceToken(newTokenHash, tokenHash);

  res.cookie(
    "token",
    generateAccessToken(dbToken.userid),
    accessCookieOptions,
  );
  res.cookie(
    "refreshToken",
    generateRefreshToken(newRawToken),
    refreshCookieOptions,
  );

  return res.json({ success: true });
};

export const logoutController = async (req: Request, res: Response) => {
  const cookieValue: unknown = req.cookies?.refreshToken;
  const rawToken =
    typeof cookieValue === "string" ? readRefreshToken(cookieValue) : null;

  if (rawToken) {
    await authService.revokeToken(hashRefreshToken(rawToken));
  }

  res.clearCookie("token", clearCookieOptions);
  res.clearCookie("refreshToken", clearCookieOptions);

  return res.json({ message: "Logged out successfully" });
};

export const loginCheckController = (req: Request, res: Response) => {
  return res.json({
    message: "Authenticated access granted",
    loggedIn: true,
    user: req.user,
  });
};
