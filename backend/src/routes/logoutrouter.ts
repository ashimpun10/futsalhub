import { Router, Request, Response, NextFunction } from "express";

const router = Router();

router.post("/", (req: Request, res: Response, next: NextFunction): void => {
  req.logout(function (err: Error | null) {
    if (err) return next(err);

    req.session.destroy((destroyErr: Error | undefined) => {
      if (destroyErr) return next(destroyErr);

      res.clearCookie("connect.sid");
      res.json({ message: "Logged out successfully" });
    });
  });
});

export default router;