import { Router } from "express";
import { getTopRatedCourts } from "./courts.controller.js";

const router = Router();

router.get("/courts/toprated", getTopRatedCourts);

export default router;
