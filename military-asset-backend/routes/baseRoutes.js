const express = require("express");
const router = express.Router();
const Base = require("../models/Base");
const authMiddleware = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/rbac");

// Create a new base (only admin)
router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN"),
  async (req, res) => {
    try {
      const { name, location } = req.body;
      if (!name || !location) {
        return res.status(400).json({ msg: "Name and location are required" });
      }

      const base = await Base.create({ name, location });
      res.status(201).json(base);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  }
);

// Get bases
router.get("/", authMiddleware, async (req, res) => {
  try {
    let bases;

    if (req.user.role === "ADMIN" || req.user.role === "LOGISTICS_OFFICER") {
      // Admin + Logistics Officer → see all bases
      bases = await Base.find();
    } else if (req.user.role === "BASE_COMMANDER") {
      // Base Commander → only see their assigned base
      if (!req.user.base) {
        return res
          .status(400)
          .json({ msg: "No base assigned to this commander" });
      }
      bases = await Base.find({ _id: req.user.base });
    } else {
      return res.status(403).json({ msg: "Not authorized to view bases" });
    }

    res.json(bases);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
