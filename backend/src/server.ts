import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import session from "express-session";
import passport from "passport";

import Authenticate from "./middlewares/authenticateuser";
import passportConfigure from "./config/passportConfig";
import signupRouter from "./routes/signuprouter";
import loginRouter from "./routes/loginrouter";
import logoutRouter from "./routes/logoutrouter";
import authRouter from "./routes/authrouter";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = ["http://localhost:5173"];

const corsOptions = {
  origin: function (origin, callback: (err: Error | null, allow?: boolean) => void) {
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

app.use(
  session({
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 172800, 
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    },
  }),
);
app.use(passport.initialize());
app.use(passport.session());
passportConfigure();

app.use(express.static("public"));

app.use("/signup", signupRouter);
app.use("/login", loginRouter);
app.use("/logout", logoutRouter);
app.use("/logincheck", authRouter);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
