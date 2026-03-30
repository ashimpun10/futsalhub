import { Request, Response, NextFunction } from "express";
import passport from "../config/passportConfig";
import User from "../models/users";

declare global {
  namespace Express {
    interface User {
      id: number;
      username:string;
      email: string;
    }
  }
}



 const isAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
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

      req.user = user; // attach user to request

      next();
    }
  )(req, res, next);
};
export default isAuthenticated