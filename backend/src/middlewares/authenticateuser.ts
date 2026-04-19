import { Request, Response, NextFunction } from "express";
import { Prisma } from "../generated/prisma/client.js";

import passport from "../config/passportConfig.js";

type User=Prisma.usersGetPayload<{}>;

const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
  return passport.authenticate(
    "jwt",
    { session: false },
    (err: any, user: User, info: any) => {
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
