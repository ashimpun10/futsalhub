import { Request,Response } from "express";
import bcrypt from "bcrypt"

import generateOtp from "../utils/otp.js";
import mailer from "../utils/mailer.js";
import pendinguserService from "../models/pendinguserService.js";


const resendOtp= async (req:Request,res:Response)=>{
    const {username,email}=req.body
    console.log("username  ",username)
    console.log("email  " ,email)
    const otp = generateOtp();
    const hashedOtp = await bcrypt.hash(otp, 10);

    await pendinguserService.changeOtp(username,hashedOtp)
    
    try {
        await mailer.sendMail({
          from: process.env.EMAIL_USER,
          to: email,
          subject: "Your OTP Code",
          text: `Your OTP is ${otp} for completing your registration. It will expire in 1 hour.`,
        });
      } catch (err) {
        console.error(
          "Error sending OTP email:",
          err instanceof Error ? err.message : err,
        );
      }
}

export default resendOtp