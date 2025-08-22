const Movement = require("../models/Movement");

// Create a new movement (purchase, transfer, assign, etc.)
exports.createMovement = async (req, res) => {
  try {
    const {
      type,
      base,
      fromBase,
      toBase,
      equipmentType,
      quantity,
      serialNumber,
      notes,
    } = req.body;

    // Validate transfer fields
    if (type === "TRANSFER" && (!fromBase || !toBase)) {
      return res.status(400).json({ msg: "Transfer requires fromBase and toBase" });
    }

    // Validate normal movement fields
    if (["PURCHASE", "ASSIGN", "EXPEND", "ADJUST"].includes(type) && !base) {
      return res.status(400).json({ msg: "Base is required for this movement" });
    }

    const movement = await Movement.create({
      type,
      base,
      fromBase,
      toBase,
      equipmentType,
      quantity,
      serialNumber,
      notes,
      createdBy: req.user._id,
    });

    res.status(201).json(movement);
  } catch (err) {
    console.error("Error creating movement:", err);
    res.status(500).json({ msg: err.message });
  }
};

// Get all movements
exports.getMovements = async (req, res) => {
  try {
    const movements = await Movement.find()
      .populate("equipmentType", "name")
      .populate("createdBy", "name email role");

    res.json(movements);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get movement by ID
exports.getMovementById = async (req, res) => {
  try {
    const movement = await Movement.findById(req.params.id)
      .populate("equipmentType", "name")
      .populate("createdBy", "name email role");

    if (!movement) return res.status(404).json({ msg: "Movement not found" });

    res.json(movement);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Delete movement (ADMIN only usually)
exports.deleteMovement = async (req, res) => {
  try {
    const movement = await Movement.findByIdAndDelete(req.params.id);
    if (!movement) return res.status(404).json({ msg: "Movement not found" });

    res.json({ msg: "Movement deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
