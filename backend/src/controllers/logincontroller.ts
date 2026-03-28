import { Request,Response,NextFunction } from "express"
import passport from "passport";
import jwt from "jsonwebtoken";

import  User  from "../models/users"; 

const JWT_SECRET = process.env.JWT_SECRET!;

const loginController= (req:Request,res:Response,next:NextFunction)=>{
    passport.authenticate(
    "local",
    { session: false },
    (err: Error | null, user: User | false, info: any) => {
      if (err) return next(err);

      if (!user) {
        return res.status(401).json({
          message: info?.message || "Invalid username or password",
        });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "1d" }
      );

      // Backend sets it
res.cookie("token", token, {
  httpOnly: true,   // JS can't access it
  secure: false,     // HTTPS only
  sameSite: "lax", //
  maxAge: 24 * 60 * 60 * 1000
});
      return res.json({ token });
    }
  )(req, res, next);

}

export default loginController