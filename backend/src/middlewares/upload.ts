import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { fileURLToPath } from "url";
import type { NextFunction, Request, Response } from "express";
import multer from "multer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const COURT_UPLOAD_DIR = path.resolve(__dirname, "../../public/uploads/courts");
export const COURT_UPLOAD_URL_PREFIX = "uploads/courts/";

const MIME_EXTENSIONS: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

fs.mkdirSync(COURT_UPLOAD_DIR, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: COURT_UPLOAD_DIR,
    filename: (_req, file, cb) =>
      cb(null, `${randomUUID()}${MIME_EXTENSIONS[file.mimetype]}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (!MIME_EXTENSIONS[file.mimetype]) {
      return cb(new Error("Only JPEG, PNG or WebP images are allowed"));
    }
    cb(null, true);
  },
}).single("image");

export const uploadCourtImage = (req: Request, res: Response, next: NextFunction) => {
  upload(req, res, (err: unknown) => {
    if (err) {
      const message =
        err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE"
          ? "Image must be 5MB or smaller"
          : err instanceof Error
            ? err.message
            : "Invalid upload";
      return res.status(400).json({ message });
    }
    next();
  });
};

export const removeFile = async (filePath: string) => {
  await fs.promises.unlink(filePath).catch(() => undefined);
};

export const removeCourtImage = async (image: string | null | undefined) => {
  if (!image?.startsWith(COURT_UPLOAD_URL_PREFIX)) return;
  await removeFile(path.join(COURT_UPLOAD_DIR, path.basename(image)));
};
