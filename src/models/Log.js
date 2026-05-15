const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
  book_id: String,
  action: String,
});

module.exports = mongoose.model("Log", logSchema, "logs");
