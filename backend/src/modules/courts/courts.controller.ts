import { Request, Response } from "express";

import type { Prisma } from "@/generated/prisma/client.js";
import { courtsService } from "./courts.service.js";

type Court = Prisma.courtsGetPayload<{}>;

export const getTopRatedCourts = async (req: Request, res: Response) => {
  const courts = await courtsService.getAllCourts();
  const toprated: Court[] = courts.filter(
    (court: Court) => (court.rating?.toNumber() ?? 0) >= 4.5,
  );
  res.json(toprated);
};
