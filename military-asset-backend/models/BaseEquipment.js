const mongoose = require("mongoose");

const BaseEquipmentSchema = new mongoose.Schema({
  base: { type: mongoose.Schema.Types.ObjectId, ref: "Base", required: true },
  equipmentType: { type: mongoose.Schema.Types.ObjectId, ref: "EquipmentType", required: true },
  quantity: { type: Number, default: 0 }
});

module.exports = mongoose.model("BaseEquipment", BaseEquipmentSchema);
