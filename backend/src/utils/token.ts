// utils/token.ts
import jwt from "jsonwebtoken";
import crypto, { hash } from "crypto";

const ACCESS_SECRET = process.env.JWT_SECRET!;
const REFRESH_SECRET = process.env.REFRESH_SECRET!;

export function generateAccessToken(userId: number) {
  return jwt.sign({ userId }, ACCESS_SECRET, { expiresIn: "15m" });
}



export function generateHashedToken() {
  const token=crypto.randomBytes(64).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  return hashedToken;
}

export function generateRefreshToken(token: string) {
  return jwt.sign({ token }, REFRESH_SECRET, { expiresIn: "7d" });
}