import { Router } from "express";
import loginController from "../controllers/logincontroller.js";

const router = Router();



router.post("/",loginController );

export default router;