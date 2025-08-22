const express = require("express");
const router = express.Router();
const EquipmentType = require("../models/EquipmentType");
const authMiddleware = require("../middleware/auth");
const  {authorizeRoles}  = require("../middleware/rbac");

// Create equipment type (only admin)
router.post("/", authMiddleware, authorizeRoles("ADMIN"), async (req, res) => {
  try {
    const { name, category, unit } = req.body;
    if (!name || !category) {
      return res.status(400).json({ msg: "Name and category are required" });
    }

    const eq = await EquipmentType.create({ name, category, unit });
    res.status(201).json(eq);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all equipment types (admin + officer + base commander)
router.get(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN", "LOGISTICS_OFFICER", "BASE_COMMANDER"),
  async (req, res) => {
    try {
      const eqTypes = await EquipmentType.find();
      res.json(eqTypes);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  }
);



module.exports = router;
