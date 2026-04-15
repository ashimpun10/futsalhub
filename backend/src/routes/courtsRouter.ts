import express from "express";
import CourtService from "../models/courtService.js";
import { CourtAttributes } from "../models/courts.js";

const router = express.Router();

router.get("/toprated", async (req: express.Request, res: express.Response) => {
  const courts = await CourtService.getAllCourts();
  const toprated: CourtAttributes[] = [];
  courts.forEach((court) => {
    if ((court.rating ?? 0) >= 4.5) {
      toprated.push(court);
    }
  });
  res.json(toprated);
});

export default router;
