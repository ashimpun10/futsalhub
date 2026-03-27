import { Request, Router, Response } from "express";
import passport from "../config/passportConfig";

const router = Router();

router.get(
  "/",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    return res.json({
      message: "Authenticated access granted",
      loggedIn: true,
      user: req.user,
    });
  }
);

export default router;