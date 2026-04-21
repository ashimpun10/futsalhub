import type { NextFunction, Request, Response } from "express";

const getStatus = (err: unknown): number => {
  if (
    typeof err === "object" &&
    err !== null &&
    "status" in err &&
    typeof err.status === "number" &&
    err.status >= 400 &&
    err.status <= 599
  ) {
    return err.status;
  }
  return 500;
};

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.headersSent) return next(err);

  const status = getStatus(err);

  if (status >= 500) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }

  const message = status === 404 ? "Not found" : "Bad request";
  return res.status(status).json({ error: message });
};
