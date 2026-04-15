import express from "express";
import { signupUser } from "../controllers/signupusercontroller.js";
import verifyOtp from "../controllers/otpverifycontroller.js";
import resendOtp from "../controllers/resendotpcontroller.js"
const router = express.Router();

router.post("/", signupUser);

router.post("/verify-otp", verifyOtp);

router.post("/resend-otp",resendOtp)


export default router;
