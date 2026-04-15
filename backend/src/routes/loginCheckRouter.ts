import { Request, Router, Response } from "express";
import passport from "../config/passportConfig.js";

const router = Router();

router.get(
  "/",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    console.log("cookies:", req.cookies);
    return res.json({
      message: "Authenticated access granted",
      loggedIn: true,
      user: req.user,
    });
  }
);

export default router;