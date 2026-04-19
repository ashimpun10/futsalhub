import express from "express";
import { Prisma } from "../generated/prisma/client.js";

import CourtService from "../services/courtService.js";

const router = express.Router();

type Court = Prisma.courtsGetPayload<{}>;

router.get("/toprated", async (req: express.Request, res: express.Response) => {
  const courts = await CourtService.getAllCourts();
  const toprated: Court[] = [];
  courts.forEach((court: Court) => {
    if ((court.rating?.toNumber() ?? 0) >= 4.5) {
      toprated.push(court);
    }
  });
  res.json(toprated);
});

export default router;
