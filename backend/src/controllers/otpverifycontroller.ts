import { Request, Response } from "express";
import bcrypt from "bcrypt";


import userService from "../services/userService.js";
import pendingUserService from "../services/pendinguserService.js";


const verifyOtp = async (req: Request, res: Response) => {
  const { username, otp } = req.body;

  const pendingUser = await pendingUserService.getValidPendingUser(username);
  if (!pendingUser) {
    return res
      .status(404)
      .json({ message: "Pending user not found or not valid" });
  }

  if (pendingUser.expire <= new Date()) {
    await pendingUserService.invalidateUser(username);
    return res
      .status(400)
      .json({ message: "OTP has expired! Please register again." });
  }

  if (pendingUser.attempts >= 5) {
    await pendingUserService.invalidateUser(username);
    return res.status(400).json({
      message:
        "You have tried more than 5 times, OTP is invalid. Please register again.",
    });
  }

  const isOtpValid = await bcrypt.compare(otp, pendingUser.otp);

  if (!isOtpValid) {
    await pendingUserService.incrementAttempt(pendingUser.username);
    return res.status(400).json({ message: "Incorrect OTP! Try again." });
  }

  const newUser = {
    username: pendingUser.username,
    email: pendingUser.email,
    password: pendingUser.password,
    name: pendingUser.fullname,
  };
  await userService.createUser(newUser);

  await pendingUserService.invalidateUser(username);

  return res.status(200).json({ message: "OTP verified successfully" });
};

export default verifyOtp;
