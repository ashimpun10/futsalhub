import type { CookieOptions } from "express";

import { env } from "@/config/env.js";
import { ACCESS_TTL_SECONDS, REFRESH_TTL_SECONDS } from "./token.js";

const baseCookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: env.NODE_ENV === "production",
};

export const accessCookieOptions: CookieOptions = {
  ...baseCookieOptions,
  maxAge: ACCESS_TTL_SECONDS * 1000,
};

export const refreshCookieOptions: CookieOptions = {
  ...baseCookieOptions,
  maxAge: REFRESH_TTL_SECONDS * 1000,
};

export const clearCookieOptions: CookieOptions = baseCookieOptions;
