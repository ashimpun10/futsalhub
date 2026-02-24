import express from "express";
import pg from "pg";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

const router = express.Router();
dotenv.config();
const db = new pg.Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: "futsalhub",
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
  idleTimeoutMillis: 30000,
});

router.post("/", async (req, res) => {
  const { username, email, password } = req.body;
  
  const existingUser = await db.query(
    "SELECT * FROM users WHERE username = $1",
    [username],
  );
  if (existingUser.rows.length > 0) {
    const suggestion = username + Math.floor(Math.random() * 1000);
    return res.status(400).json({ message: "Username already exists", suggestion:suggestion });
  } else {
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await db.query(
        "INSERT INTO users (username,email,password) VALUES ($1,$2,$3) RETURNING *",
        [username, email, hashedPassword],
      );
      res
        .status(201)
        .json({
          message: "User registered successfully",
          user: result.rows[0],
        });
      console.log("User registered successfully");
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error registering user", error: error.message });
    }
  }
});

export default router;
