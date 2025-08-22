const mongoose = require("mongoose");

const EquipmentTypeSchema = new mongoose.Schema({
  name: String,
  category: { type: String, enum: ["SERIALIZED", "BULK"], required: true },
  unit: { type: String, default: "unit" },
});

module.exports = mongoose.model("EquipmentType", EquipmentTypeSchema);
