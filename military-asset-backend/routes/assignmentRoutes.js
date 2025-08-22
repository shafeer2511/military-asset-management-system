const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/rbac");
const Assignment = require("../models/Assignment");
const EquipmentType = require("../models/EquipmentType");

// Create assignment (Admin + Logistics Officer)
router.post("/", authMiddleware, authorizeRoles("ADMIN", "LOGISTICS_OFFICER"), async (req, res) => {
  try {
    const { equipmentTypeId, assignedToName, assignedToType, quantity } = req.body;

    if (!equipmentTypeId || !assignedToName || !assignedToType || !quantity) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const eqType = await EquipmentType.findById(equipmentTypeId);
    if (!eqType) return res.status(404).json({ msg: "Equipment type not found" });

    const assignment = await Assignment.create({
      equipmentType: { name: eqType.name, category: eqType.category },
      assignedTo: { name: assignedToName, type: assignedToType },
      quantity,
      assignedAt: new Date()
    });

    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all assignments (Admin + Logistics Officer + Commander)
router.get("/", authMiddleware, authorizeRoles("ADMIN", "LOGISTICS_OFFICER", "COMMANDER"), async (req, res) => {
  try {
    const assignments = await Assignment.find();
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
