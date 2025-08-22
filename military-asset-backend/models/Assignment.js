const mongoose = require("mongoose");

const AssignmentSchema = new mongoose.Schema({
  equipmentType: {
    name: { type: String, required: true },
    category: { type: String, enum: ["SERIALIZED", "BULK"], required: true }
  },
  assignedTo: {
    name: { type: String, required: true },   // Soldier/Base/Unit name
    type: { type: String, enum: ["SOLDIER", "UNIT", "BASE"], required: true }
  },
  quantity: { type: Number, required: true },
  assignedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Assignment", AssignmentSchema);
