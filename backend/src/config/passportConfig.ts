import passport, { use } from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";
import { userService } from "../models/userService";

declare global {
  namespace Express {
    interface User {
      id: number;
      username: string;
      password: string;
      email: string;
    }
  }
}

export default function passportConfigure() {
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await userService.getUserByUsername(username);
        if (!user) {
          return done(null, false, { message: "Incorrect username." });
        } else {
          const isMatch = await bcrypt.compare(password, user.password);
          if (!isMatch) {
            return done(null, false, { message: "Incorrect password." });
          } else {
            return done(null, user);
          }
        }
      } catch (err) {
        return done(err, false);
      }
    }),
  );
  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id, done) => {
    const user = await userService.getUserById(id as number);

    if (!user) return done(null, null);

    done(null, user.toJSON());
  });
}
