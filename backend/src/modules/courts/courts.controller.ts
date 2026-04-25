import { Request, Response } from "express";

import type { Prisma } from "@/generated/prisma/client.js";
import type { SafeUser } from "@/modules/auth/auth.service.js";
import {
  COURT_UPLOAD_URL_PREFIX,
  removeCourtImage,
  removeFile,
} from "@/middlewares/upload.js";
import { courtsService } from "./courts.service.js";
import { courtInputSchema, courtUpdateSchema } from "./courts.schema.js";

type Court = Prisma.courtsGetPayload<{}>;

const parseId = (value: string | string[]) => {
  if (typeof value !== "string") return null;
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const getUserId = (req: Request) => (req.user as SafeUser).id;

const uploadedImagePath = (req: Request) =>
  req.file ? `${COURT_UPLOAD_URL_PREFIX}${req.file.filename}` : undefined;

// Uploaded files are written to disk before validation runs, so discard them on any rejection.
const reject = async (req: Request, res: Response, status: number, message: string) => {
  if (req.file) await removeFile(req.file.path);
  return res.status(status).json({ message });
};

const findCourtOr404 = async (req: Request, res: Response): Promise<Court | null> => {
  const id = parseId(req.params.id);
  const court = id ? await courtsService.getCourtById(id) : null;
  if (!court) {
    await reject(req, res, 404, "Court not found");
    return null;
  }
  return court;
};

const findOwnedCourtOr4xx = async (req: Request, res: Response): Promise<Court | null> => {
  const court = await findCourtOr404(req, res);
  if (!court) return null;
  if (court.user_id !== getUserId(req)) {
    await reject(req, res, 403, "You can only modify your own courts");
    return null;
  }
  return court;
};

export const getTopRatedCourts = async (req: Request, res: Response) => {
  const courts = await courtsService.getAllCourts();
  const toprated: Court[] = courts.filter(
    (court: Court) => (court.rating?.toNumber() ?? 0) >= 4.5,
  );
  res.json(toprated);
};

export const getCourts = async (_req: Request, res: Response) => {
  res.json(await courtsService.getAllCourts());
};

export const getCourtById = async (req: Request, res: Response) => {
  const court = await findCourtOr404(req, res);
  if (court) res.json(court);
};

export const createCourt = async (req: Request, res: Response) => {
  const parsed = courtInputSchema.safeParse(req.body);
  if (!parsed.success) {
    return reject(req, res, 400, parsed.error.issues[0]?.message ?? "Invalid input");
  }

  const court = await courtsService.createCourt({
    ...parsed.data,
    image: uploadedImagePath(req) ?? null,
    user_id: getUserId(req),
  });
  res.status(201).json(court);
};

export const updateCourt = async (req: Request, res: Response) => {
  const existing = await findOwnedCourtOr4xx(req, res);
  if (!existing) return;

  const parsed = courtUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return reject(req, res, 400, parsed.error.issues[0]?.message ?? "Invalid input");
  }

  const newImage = uploadedImagePath(req);
  const court = await courtsService.updateCourt(existing.id, {
    ...parsed.data,
    ...(newImage && { image: newImage }),
  });

  if (newImage) await removeCourtImage(existing.image);
  res.json(court);
};

export const deleteCourt = async (req: Request, res: Response) => {
  const existing = await findOwnedCourtOr4xx(req, res);
  if (!existing) return;

  await courtsService.deleteCourt(existing.id);
  await removeCourtImage(existing.image);
  res.status(204).end();
};
