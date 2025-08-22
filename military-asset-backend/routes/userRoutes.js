const express = require("express");
const router = express.Router();
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/rbac");

// Get all users (ADMIN only)
router.get("/", authMiddleware, authorizeRoles("ADMIN"), async (req, res) => {
  try {
    const users = await User.find().select("-passwordHash");
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Create a new user (ADMIN only)
router.post("/", authMiddleware, authorizeRoles("ADMIN"), async (req, res) => {
  try {
    const { name, email, passwordHash, role, base } = req.body;
    if (!name || !email || !role) {
      return res.status(400).json({ msg: "Name, email and role are required" });
    }

    const user = await User.create({ name, email, passwordHash, role, base });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Update user (ADMIN only)
router.put("/:id", authMiddleware, authorizeRoles("ADMIN"), async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).select("-passwordHash");
    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Delete user (ADMIN only)
router.delete("/:id", authMiddleware, authorizeRoles("ADMIN"), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ msg: "User deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
