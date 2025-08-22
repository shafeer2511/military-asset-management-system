const mongoose = require("mongoose");

const BaseSchema = new mongoose.Schema({
  name: { type: String, unique: true },
  location: String,
});

module.exports = mongoose.model("Base", BaseSchema);
