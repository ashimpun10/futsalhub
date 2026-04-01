import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import cookieParser from "cookie-parser"

import passport from "./config/passportConfig";

import signupRouter from "./routes/signuprouter";
import loginRouter from "./routes/loginrouter";
import logoutRouter from "./routes/logoutrouter";
import logincheckRouter from "./routes/loginCheckRouter";
import topRatedRouter from "./routes/courtsRouter";
import refreshTokenRouter from "./routes/refreshtokenrouter";
import refreshCleanupSchedule from "./cron/refreshtokenCleanup";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = ["http://localhost:5173"];

const corsOptions = {
  origin: function (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(passport.initialize());


app.use(express.static(path.join(__dirname, "public")));

app.use("/signup", signupRouter);
app.use("/login", loginRouter);
app.use("/logout", logoutRouter);
app.use("/logincheck", logincheckRouter);
app.use("/courts", topRatedRouter);
app.use("/refresh-token", refreshTokenRouter);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

refreshCleanupSchedule.start();
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});