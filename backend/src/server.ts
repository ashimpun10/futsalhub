import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import session from "express-session";
import passport from "passport";
import connectPgSimple from "connect-pg-simple";
import path from "path";
import{db} from "./config/db";


import Authenticate from "./middlewares/authenticateuser";
import passportConfigure from "./config/passportConfig";
import signupRouter from "./routes/signuprouter";
import loginRouter from "./routes/loginrouter";
import logoutRouter from "./routes/logoutrouter";
import authRouter from "./routes/authrouter";
import topRatedRouter from "./routes/courtsRouter";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const PgSession = connectPgSimple(session);

const allowedOrigins = ["http://localhost:5173"];

const corsOptions = {
  origin: function (origin:string|undefined, callback: (err: Error | null, allow?: boolean) => void) {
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
     store: new PgSession({
      pool: db, // PostgreSQL connection pool
      tableName: "user_sessions",
      ttl: 86400,
    }),
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 17280000, 
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    },
  }),
);
app.use(passport.initialize());
app.use(passport.session());
passportConfigure();

app.use(express.static(path.join(__dirname, 'public')));

app.use("/signup", signupRouter);
app.use("/login", loginRouter);
app.use("/logout", logoutRouter);
app.use("/logincheck", authRouter);
app.use("/courts", topRatedRouter);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
