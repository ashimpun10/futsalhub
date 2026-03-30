import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';    


import { generateAccessToken } from '../utils/token';
import refreshTokenService from '../models/refreshTokenService';

const refreshController = async (req: Request, res: Response) => {
  console.log("Refresh token attempt:", req.cookies);
  const refreshTokenFromCookie = req.cookies.refreshToken;
  const REFRESH_SECRET = process.env.REFRESH_SECRET!;
  
  if (!refreshTokenFromCookie) {
    return res.status(401).json({ error: 'No refresh token' });
  }

  try {
    const decoded = jwt.verify(refreshTokenFromCookie, REFRESH_SECRET) as { token: string };
    const hashedTokenFromJWT = decoded.token; 
    
    const dbToken = await refreshTokenService.getRefreshTokenByToken(hashedTokenFromJWT);
    console.log("DB Token:", dbToken);
    
    if (!dbToken || dbToken.expiresat < new Date()) {
      console.log("Invalid or expired refresh token");
      return res.status(401).json({ error: 'Invalid refresh token' });
    }

    // 3. Get userId from DB
    const userId = dbToken.userid;
    
    // 4. Generate new access token
    const newAccessToken = generateAccessToken(userId);
    
    // 5. Set new access cookie
    res.cookie('token', newAccessToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000
    });
    
    res.json({ success: true });
    
  } catch (error) {
    console.log("No Refresh token present");
    res.status(401).json({ error: 'Refresh token expired or invalid' });
  }
};

export default refreshController;