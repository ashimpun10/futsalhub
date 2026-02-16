import express from "express";

const router = express.Router();

router.post("/", (req, res) => {
  const { username, email, password } = req.body
  res.status(200).send(`User registered successfully ${username}`);
});

export default router;