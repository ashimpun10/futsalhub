import { Router } from "express";
import passport from "@/config/passportConfig.js";
import { authLimiter, resendOtpLimiter } from "@/middlewares/rateLimiters.js";
import { validateBody } from "@/middlewares/validate.js";
import {
  loginSchema,
  resendOtpSchema,
  signupSchema,
  verifyOtpSchema,
} from "./auth.schema.js";
import {
  signupUser,
  verifyOtp,
  resendOtp,
  loginController,
  refreshController,
  logoutController,
  loginCheckController,
} from "./auth.controller.js";

const router = Router();

router.post("/signup", authLimiter, validateBody(signupSchema), signupUser);
router.post(
  "/signup/verify-otp",
  authLimiter,
  validateBody(verifyOtpSchema),
  verifyOtp,
);
router.post(
  "/signup/resend-otp",
  resendOtpLimiter,
  validateBody(resendOtpSchema),
  resendOtp,
);
router.post("/login", authLimiter, validateBody(loginSchema), loginController);
router.post("/logout", logoutController);
router.post("/refresh-token", authLimiter, refreshController);
router.get(
  "/logincheck",
  passport.authenticate("jwt", { session: false }),
  loginCheckController,
);

export default router;
