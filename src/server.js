import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import urlRoutes from "./routes/url.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/", urlRoutes);

mongoose.connect(process.env.MONGO_URI).then(() =>
  app.listen(4000, () =>
    console.log("🚀 URL Shortener running on http://localhost:4000")
  )
);
