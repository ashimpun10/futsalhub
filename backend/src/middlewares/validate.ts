import type { NextFunction, Request, Response } from "express";
import type { z } from "zod";

export const validateBody =
  <T>(schema: z.ZodType<T>) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: result.error.issues[0]?.message ?? "Invalid input",
      });
    }
    req.body = result.data;
    next();
  };
