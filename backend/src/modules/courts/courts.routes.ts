import { Router } from "express";
import isAuthenticated from "@/middlewares/authenticate.js";
import { uploadCourtImage } from "@/middlewares/upload.js";
import {
  createCourt,
  deleteCourt,
  getCourtById,
  getCourts,
  getTopRatedCourts,
  updateCourt,
} from "./courts.controller.js";

const router = Router();

router.get("/courts", getCourts);
router.get("/courts/toprated", getTopRatedCourts);
router.get("/courts/:id", getCourtById);
router.post("/courts", isAuthenticated, uploadCourtImage, createCourt);
router.put("/courts/:id", isAuthenticated, uploadCourtImage, updateCourt);
router.delete("/courts/:id", isAuthenticated, deleteCourt);

export default router;
