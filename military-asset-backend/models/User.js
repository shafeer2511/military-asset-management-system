const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  passwordHash: String,
  role: { type: String, enum: ["ADMIN", "BASE_COMMANDER", "LOGISTICS_OFFICER"], required: true },
  base: { type: String },   // e.g., "DELHI_BASE"
  active: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
