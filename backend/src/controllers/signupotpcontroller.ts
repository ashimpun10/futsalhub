import { Request, Response } from "express";
import bcrypt from "bcrypt";


import { userService } from "../models/userService";
import pendingUserService from "../models/pendinguserService";

const verifyOtp = async (req: Request, res: Response) => {
  const { username, otp } = req.body;
  console.log(req.body)
  const pendingUser = await pendingUserService.getValidPendingUser(username);
  if (!pendingUser) {
    return res.status(404).json({ message: "Pending user not found" });
  } else {
    if (pendingUser.expire > new Date()) {
      if(pendingUser.valid===true){
        if(pendingUser.attempts<5){
      const isOtpValid = await bcrypt.compare(otp, pendingUser.otp);
      if (isOtpValid) {
        const newUser={
            username:pendingUser.username,
            email:pendingUser.email,
            password:pendingUser.password
        }
        await userService.createUser(newUser);

        return res.status(200).json({ message: "OTP verified successfully" });
      } else {

        pendingUserService.incrementAttempt(pendingUser.username)
        return res.status(400).json({ message: "Incorrect OTP! Try again." });

      }
    }else{
        return res.status(400).json({message:"You have tried more than 5 times so otp became invalid Please register again"})
    }
  }else{
    return res.status(400).json({message:"OTP has became invalid! Register the user again"})
  }
    }else{
        return res.status(400).json({ message: "OTP has expired! Please register again." });
    }
  }
};
export default verifyOtp;
