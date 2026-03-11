import express from "express";
import { signupUser } from "../controllers/signupusercontroller";
const router = express.Router();

router.post("/", signupUser);

export default router;
