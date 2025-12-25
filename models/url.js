const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema(
  {
    shortID: { type: String, required: true, unique: true },
    originalURL: { type: String, required: true },
    visited: [{ timestamp: { type: Number } }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("URL", urlSchema);