import express from "express";
import { signupUser } from "../controllers/signupusercontroller";
import verifyOtp from "../controllers/otpverifycontroller";
import resendOtp from "../controllers/resendotpcontroller"
const router = express.Router();

router.post("/", signupUser);

router.post("/verify-otp", verifyOtp);

router.post("/resend-otp",resendOtp)


export default router;
