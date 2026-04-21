import { beforeAll, describe, expect, it } from "vitest";
import { signupSchema, verifyOtpSchema } from "./auth.schema.js";
import generateOtp from "@/utils/otp.js";

type TokenUtils = typeof import("@/utils/token.js");
let tokenUtils: TokenUtils;

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  process.env.DATABASE_URL = "postgresql://test:test@localhost:5432/test";
  process.env.JWT_SECRET = "test-jwt-secret-that-is-at-least-32-characters";
  process.env.REFRESH_SECRET = "test-refresh-secret-that-is-at-least-32-characters";
  process.env.EMAIL_USER = "test@example.com";
  process.env.EMAIL_PASS = "test-password";

  tokenUtils = await import("@/utils/token.js");
});

describe("authentication security utilities", () => {
  it("normalizes signup usernames and email addresses", () => {
    const result = signupSchema.parse({
      username: "  CourtFan  ",
      email: "  PLAYER@EXAMPLE.COM  ",
      password: "valid-password",
    });

    expect(result.username).toBe("CourtFan");
    expect(result.email).toBe("player@example.com");
  });

  it("rejects malformed emails and passwords below the minimum length", () => {
    const invalidEmail = signupSchema.safeParse({
      username: "CourtFan",
      email: "not-an-email",
      password: "valid-password",
    });
    const shortPassword = signupSchema.safeParse({
      username: "CourtFan",
      email: "player@example.com",
      password: "short",
    });

    expect(invalidEmail.success).toBe(false);
    expect(shortPassword.success).toBe(false);
  });

  it("rejects signup passwords that exceed bcrypt's 72-byte limit", () => {
    const result = signupSchema.safeParse({
      username: "CourtFan",
      email: "player@example.com",
      password: "é".repeat(37),
    });

    expect(result.success).toBe(false);
  });

  it("accepts a six-digit OTP and trims its username", () => {
    const result = verifyOtpSchema.parse({ username: "  CourtFan ", otp: "004219" });

    expect(result.username).toBe("CourtFan");
    expect(result.otp).toBe("004219");
  });

  it("rejects OTPs that are not exactly six digits", () => {
    for (const otp of ["12345", "1234567", "12a456"]) {
      expect(verifyOtpSchema.safeParse({ username: "CourtFan", otp }).success).toBe(
        false,
      );
    }
  });

  it("generates six-digit OTPs and round-trips signed refresh tokens", () => {
    expect(generateOtp()).toMatch(/^\d{6}$/);

    const rawToken = "test-refresh-token";
    const signedToken = tokenUtils.generateRefreshToken(rawToken);
    expect(tokenUtils.readRefreshToken(signedToken)).toBe(rawToken);
    expect(tokenUtils.hashRefreshToken(rawToken)).toMatch(/^[a-f0-9]{64}$/);
  });
});
