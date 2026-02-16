import express from 'express';
import cors from 'cors';
import signupRouter from './routes/signup.js';

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = ["http://localhost:5173"];

const corsOptions = {
  origin: function (origin, callback) {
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
app.use(express.static('public'));
app.use('/signup', signupRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});