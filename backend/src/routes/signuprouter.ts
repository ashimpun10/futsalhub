import express from "express";
import { signupUser } from "../controllers/signupusercontroller";
const router = express.Router();

router.post("/", signupUser);

router.post("/verify-otp", async (req, res) => {
  const { username, otp } = req.body;
  
});


export default router;
