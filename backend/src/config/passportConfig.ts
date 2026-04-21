import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import bcrypt from "bcryptjs";
import type { Request } from "express";

import { authService } from "@/modules/auth/auth.service.js";
import { env } from "./env.js";

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const user = await authService.getUserByUsername(username);
      const isMatch = user ? await bcrypt.compare(password, user.password) : false;

      if (!user || !isMatch) {
        return done(null, false, { message: "Invalid username or password" });
      }

      // The hash is only needed for the comparison above; never attach it to req.user.
      const { password: _password, ...safeUser } = user;
      return done(null, safeUser);
    } catch (err) {
      return done(err);
    }
  }),
);

passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) =>
          typeof req.cookies?.token === "string" ? req.cookies.token : null,
      ]),
      secretOrKey: env.JWT_SECRET,
      algorithms: ["HS256"],
    },
    async (payload: { userId?: unknown }, done) => {
      try {
        if (typeof payload.userId !== "number") return done(null, false);
        const user = await authService.getUserById(payload.userId);
        return done(null, user ?? false);
      } catch (err) {
        return done(err, false);
      }
    },
  ),
);

export default passport;
