import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { userService } from "../models/userService";



dotenv.config();
export const signupUser = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  const existingUser = await userService.getUserByUsername(username);
  if (existingUser) {
    const suggestion = username + Math.floor(Math.random() * 1000);
    return res
      .status(400)
      .json({ message: "Username already exists", suggestion: suggestion });
  } else {
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
      username,
      email,
      password: hashedPassword, 
    };

      const result = await userService.createUser(newUser)
      const { password: _, ...safeUser } = result.toJSON();
      res.status(201).json({
        message: "User registered successfully",
        user: safeUser
      });
      console.log("User registered successfully");
    } catch (err) {
      if (err instanceof Error) {
        console.error("Error registering user:", err.message);
        res.status(500).json({ message: "Internal server error" });
      }
    }
  }
};
