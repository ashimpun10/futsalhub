import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import refreshTokenService from "../services/refreshTokenService.js";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken;
  const REFRESH_SECRET = process.env.REFRESH_SECRET!;

  const decodedToken = jwt.verify(refreshToken, REFRESH_SECRET) as {
    token: string;
  } | null;

  await refreshTokenService.revokeToken(decodedToken?.token || "");

  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });

  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });

  return res.json({ message: "Logged out successfully" });
});

export default router;
