import express from "express"
import env from "dotenv"
import cookieparser from "cookie-parser"
import authRouter from "./Routes/authRoutes.js"
import userRouter from "./Routes/userRoutes.js"
import cors from "cors"
export const app = express()
env.config()
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials:true
  })
);
app.use(cookieparser())
app.use(express.json())

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);