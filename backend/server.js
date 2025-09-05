import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import 'dotenv/config';
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

// app config
const app = express();
const port = process.env.PORT || 4000;

// middleware
app.use(express.json());

//  CORS setup
const allowedOrigins = [
  "http://localhost:5173",      
    "http://localhost:3001",                                      // local frontend dev
  "https://food-delivery-main-tau.vercel.app",                      // main frontend
  "https://food-delivery-main-frtr.vercel.app",                     // admin panel
  "https://food-delivery-main-bbob32bmm-muskans-projects-a938ae85.vercel.app"  // additional deployment
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps, curl, Postman)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg = ` This origin is not allowed by CORS: ${origin}`;
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// db connection
connectDB();

// api endpoints
app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

app.get("/", (req, res) => {
  res.send("API Working ✅");
});

// start server
app.listen(port, () => {
  console.log(` Server started on http://localhost:${port}`);
});
