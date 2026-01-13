import mongoose from "mongoose";

const UrlSchema = new mongoose.Schema({
  originalUrl: String,
  shortCode: { type: String, unique: true },
  clicks: { type: Number, default: 0 }
});

export default mongoose.model("Url", UrlSchema);
