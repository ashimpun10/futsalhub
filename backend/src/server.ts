import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import cookieParser from "cookie-parser"
import { fileURLToPath } from "url";

import passport from "./config/passportConfig.js";

import signupRouter from "./routes/signuprouter.js";
import loginRouter from "./routes/loginrouter.js";
import logoutRouter from "./routes/logoutrouter.js";
import logincheckRouter from "./routes/loginCheckRouter.js";
import topRatedRouter from "./routes/courtsRouter.js";
import refreshTokenRouter from "./routes/refreshtokenrouter.js";
import refreshCleanupSchedule from "./cron/refreshtokenCleanup.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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