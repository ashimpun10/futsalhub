import jwt from "jsonwebtoken";
import crypto from "crypto";

import { env } from "@/config/env.js";

const JWT_ALGORITHM = "HS256";

export const ACCESS_TTL_SECONDS = 15 * 60;
export const REFRESH_TTL_SECONDS = 7 * 24 * 60 * 60;
export const REFRESH_TTL_MS = REFRESH_TTL_SECONDS * 1000;

export function generateAccessToken(userId: number) {
  return jwt.sign({ userId }, env.JWT_SECRET, {
    algorithm: JWT_ALGORITHM,
    expiresIn: ACCESS_TTL_SECONDS,
  });
}

export function generateRawRefreshToken(): string {
  return crypto.randomBytes(64).toString("hex");
}

export function hashRefreshToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export function generateRefreshToken(rawToken: string) {
  return jwt.sign({ token: rawToken }, env.REFRESH_SECRET, {
    algorithm: JWT_ALGORITHM,
    expiresIn: REFRESH_TTL_SECONDS,
  });
}

export function readRefreshToken(cookieValue: string): string | null {
  try {
    const payload = jwt.verify(cookieValue, env.REFRESH_SECRET, {
      algorithms: [JWT_ALGORITHM],
    });
    if (typeof payload === "object" && typeof payload.token === "string") {
      return payload.token;
    }
    return null;
  } catch {
    return null;
  }
}
