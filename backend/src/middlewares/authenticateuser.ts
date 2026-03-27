import { Request, Response, NextFunction } from "express";
import passport from "../config/passportConfig";

 const isAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  return passport.authenticate(
    "jwt",
    { session: false },
    (err: any, user: any, info: any) => {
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