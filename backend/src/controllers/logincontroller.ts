import { Request, Response, NextFunction } from "express";
import passport from "passport";
import { Prisma } from "../generated/prisma/client.js";

import {
  generateAccessToken,
  generateHashedToken,
  generateRefreshToken,
} from "../utils/token.js";
import RefreshTokenService from "../services/refreshTokenService.js";


type User = Prisma.usersGetPayload<{}>;
const loginController = (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate(
    "local",
    { session: false },
    async (err: Error | null, user: User | false, info: any) => {
      if (err) return next(err);

      if (!user) {
        return res.status(401).json({
          message: info?.message || "Invalid username or password",
        });
      }

      const accessToken = generateAccessToken(user.id);
      const refreshToken = generateHashedToken();
      const refreshTokenJWT = generateRefreshToken(refreshToken);

      const newToken = {
        userid: user.id,
        token: refreshToken,
        expiresat: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      };
      try {
        await RefreshTokenService.createRefreshToken(newToken);
      } catch (error) {
        console.error("Error storing refresh token in database:", error);
        return res.status(500).json({ message: "Internal server error" });
      }

      // Backend sets it
      res.cookie("token", accessToken, {
        httpOnly: true, // JS can't access it
        secure: false, // HTTPS only
        sameSite: "lax", //
        maxAge: 15 * 60 * 1000,
      });
      res.cookie("refreshToken", refreshTokenJWT, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      return res.json({
        success: true,
        user: { id: user.id, name: user.username },
      });
    },
  )(req, res, next);
};

export default loginController;
