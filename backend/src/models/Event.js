const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  dateTime: Date,
  venue: String,
  address: String,
  city: {
    type: String,
    default: "Sydney"
  },
  description: String,
  category: String,
  imageUrl: String,
  source: String,
  originalUrl: {
    type: String,
    unique: true
  },
  status: {
    type: String,
    default: "new"
  },
  lastScrapedAt: Date,
  importedAt: Date,
  importedBy: String,
  importNotes: String
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);