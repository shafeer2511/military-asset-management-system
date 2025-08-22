const mongoose = require("mongoose");

const TransferSchema = new mongoose.Schema({
  fromBase: {
    name: { type: String, required: true },
    location: { type: String, required: true }
  },
  toBase: {
    name: { type: String, required: true },
    location: { type: String, required: true }
  },
  equipmentType: {
    name: { type: String, required: true },
    category: { type: String, enum: ["SERIALIZED", "BULK"], required: true }
  },
  quantity: { type: Number, required: true },
  transferredAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Transfer", TransferSchema);
