const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/rbac");
const Transfer = require("../models/Transfer");
const Base = require("../models/Base");
const EquipmentType = require("../models/EquipmentType");

// Create a transfer (Admin only)
router.post("/", authMiddleware, authorizeRoles("ADMIN"), async (req, res) => {
  try {
    const { fromBaseId, toBaseId, equipmentTypeId, quantity } = req.body;

    if (!fromBaseId || !toBaseId || !equipmentTypeId || !quantity) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const fromBase = await Base.findById(fromBaseId);
    const toBase = await Base.findById(toBaseId);
    if (!fromBase || !toBase) return res.status(404).json({ msg: "Base not found" });

    const eqType = await EquipmentType.findById(equipmentTypeId);
    if (!eqType) return res.status(404).json({ msg: "Equipment type not found" });

    // Save strings instead of ObjectId
    const transfer = await Transfer.create({
      fromBase: { name: fromBase.name, location: fromBase.location },
      toBase: { name: toBase.name, location: toBase.location },
      equipmentType: { name: eqType.name, category: eqType.category },
      quantity,
      transferredAt: new Date()
    });

    res.status(201).json(transfer);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all transfers (Admin + Logistics Officer + Commander can view)
router.get(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN", "LOGISTICS_OFFICER", "COMMANDER"),
  async (req, res) => {
    try {
      const transfers = await Transfer.find();
      res.json(transfers);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  }
);

module.exports = router;
