import { corsOrigins } from "./config/env.js";

import express from "express";
import cors, { type CorsOptions } from "cors";
import helmet from "helmet";
import path from "path";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";

import passport from "./config/passportConfig.js";
import authRouter from "./modules/auth/auth.routes.js";
import courtsRouter from "./modules/courts/courts.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || corsOrigins.includes(origin)) return callback(null, true);
    return callback(null, false);
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};

export const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors(corsOptions));
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));
app.use(cookieParser());

app.use(passport.initialize());

// Same URLs as before: files live in backend/public/uploads/...
app.use(express.static(path.resolve(__dirname, "../public")));

app.use(authRouter);
app.use(courtsRouter);

app.use(errorHandler);
