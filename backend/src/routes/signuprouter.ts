import express from "express";
import { signupUser } from "../controllers/signupusercontroller";
import verifyOtp from "../controllers/otpverifycontroller";
const router = express.Router();

router.post("/", signupUser);

router.post("/verify-otp", verifyOtp);


export default router;
