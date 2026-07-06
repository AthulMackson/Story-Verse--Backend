import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import storyRoutes from "./routes/storyRoutes.js"
import userRoutes from "./routes/userRoutes.js"


dotenv.config();

 
connectDB();

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/stories",storyRoutes);
app.use("/api/users", userRoutes);
console.log("User routes loaded");


app.get("/", (req, res) => {
  res.send("Api is running....");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
  
});