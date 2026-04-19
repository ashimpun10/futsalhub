import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { Request, Response } from "express";

import userService from "../services/userService.js";
import PendingUserService from "../services/pendinguserService.js";
import generateOtp from "../utils/otp.js";
import mailer from "../utils/mailer.js";

dotenv.config();

export const signupUser = async (req: Request, res: Response) => {
  const { username, email, password, fullname } = req.body;

  const existingUser = await userService.getUserByUsername(username);

  if (existingUser) {
    const suggestion = username + Math.floor(Math.random() * 1000);
    return res.status(400).json({
      message: "Username already exists",
      suggestion
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOtp();
    const hashedOtp = await bcrypt.hash(otp, 10);

    const newUser = {
      username,
      email,
      password: hashedPassword,
      otp: hashedOtp,
      expire: new Date(Date.now() + 60 * 60 * 1000),
      fullname
    };

    await PendingUserService.invalidateUser(username);

    const result = await PendingUserService.createPendingUser(newUser);

    const { password: _, otp: __, ...safeUser } = result;

    try {
      await mailer.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Your OTP Code",
        text: `Your OTP is ${otp} for completing your registration. It will expire in 1 hour.`
      });
    } catch (err) {
      console.error(
        "Error sending OTP email:",
        err instanceof Error ? err.message : err
      );
    }

    return res.status(201).json({
      message: "User registered successfully",
      user: safeUser
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Error registering user:", err.message);
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};