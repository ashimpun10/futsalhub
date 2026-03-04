import express from "express";
import passport from "passport";

const router = express.Router();

router.post("/", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user)
      return res
        .status(401)
        .json({ success: false, message: info?.message || "Login failed" });

    req.logIn(user, (err) => {
      if (err) return next(err); 
      return res.json({ success: true, username: user.username });
    });
  })(req, res, next);
});

export default router;
