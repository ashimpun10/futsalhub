import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";
import {db} from "./db";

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
        const response = await db.query(
          "SELECT * FROM users WHERE username = $1",
          [username],
        );
        const user = response.rows[0];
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
  passport.deserializeUser((id, done) => {
    const user = db.query(
      "SELECT * FROM users WHERE id = $1",
      [id],
      (err, result) => {
        if (err) return done(err, null);
        done(null, result.rows[0]);
      },
    );
  });
}
