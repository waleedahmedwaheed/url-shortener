import express from "express";
import shortid from "shortid";
import Url from "../models/Url.js";
import redis from "../redis.js";

const router = express.Router();

/* Create short URL */
router.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;
  const shortCode = shortid.generate();

  const url = await Url.create({ originalUrl, shortCode });
  await redis.set(shortCode, originalUrl);

  res.json({ shortUrl: `http://localhost:4000/${shortCode}` });
});

/* Redirect */
router.get("/:code", async (req, res) => {
  const { code } = req.params;

  let originalUrl = await redis.get(code);
  if (!originalUrl) {
    const url = await Url.findOne({ shortCode: code });
    if (!url) return res.status(404).send("Not found");

    originalUrl = url.originalUrl;
    await redis.set(code, originalUrl);
    url.clicks++;
    await url.save();
  }

  res.redirect(originalUrl);
});

/* Analytics */
router.get("/analytics/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  res.json({ clicks: url?.clicks || 0 });
});

export default router;
