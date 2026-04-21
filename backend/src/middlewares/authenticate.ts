import type { NextFunction, Request, Response } from "express";

import passport from "@/config/passportConfig.js";
import type { SafeUser } from "@/modules/auth/auth.service.js";

const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
  return passport.authenticate(
    "jwt",
    { session: false },
    (err: unknown, user: SafeUser | false) => {
      if (err) return next(err);

      if (!user) {
        return res.status(401).json({
          message: "Unauthorized",
        });
      }

      req.user = user;

      next();
    },
  )(req, res, next);
};

export default isAuthenticated;
