import { Router, Request, Response, NextFunction } from "express";
import loginController from "../controllers/logincontroller";

const router = Router();



router.post("/",loginController );

export default router;