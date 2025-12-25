const { nanoid } = require('nanoid');
const URL = require('../models/url');

async function handleGenerateShortUrl(req, res) {
  try {
    const { url } = req.body;

    if (!url || typeof url !== "string") {
      return res.status(400).json({ error: "URL is required" });
    }

    const shortID = nanoid(8);

    await URL.create({
      shortID,
      originalURL: url,
      visited: []
    });

    return res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      id: shortID,
      shortUrl: `${req.protocol}://${req.get("host")}/${shortID}`
    });

  } catch (err) {
    console.error("Error creating short URL:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

async function visitedClicks(req,res) {
  const shortID = req.params.shortID;
  const result = await URL.findOne({ shortID });
  return res.json({ 
    totalClicks: result.visited.length,
    visits: result.visited });
}

module.exports = { handleGenerateShortUrl, visitedClicks };