const mongoose = require("mongoose");

const MovementSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        "PURCHASE",
        "TRANSFER",
        "ASSIGN",
        "EXPEND",
        "ADJUST",
      ],
      required: true,
    },

    // For purchase, assign, expend, adjust
    base: { type: String }, // base code or name

    // For transfers
    fromBase: { type: String },
    toBase: { type: String },

    equipmentType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EquipmentType",
      required: true,
    },

    quantity: { type: Number, default: 1 }, // bulk items
    serialNumber: String, // serialized items
    notes: String,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movement", MovementSchema);
