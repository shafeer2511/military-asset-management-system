const Movement = require("../models/Movement");
const EquipmentType = require("../models/EquipmentType");
const Base = require("../models/Base");

// 📌 Record a new purchase
exports.addPurchase = async (req, res) => {
  try {
    const { baseId, equipmentTypeId, quantity, serialNumber, notes } = req.body;

    // Validate required fields
    if (!baseId || !equipmentTypeId || (!quantity && !serialNumber)) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    // Ensure base and equipment type exist
    const base = await Base.findById(baseId);
    if (!base) return res.status(404).json({ msg: "Base not found" });

    const equipment = await EquipmentType.findById(equipmentTypeId);
    if (!equipment) return res.status(404).json({ msg: "Equipment type not found" });

    // Create purchase movement
    const purchase = await Movement.create({
      type: "PURCHASE",
      base: baseId,
      equipmentType: equipmentTypeId,
      quantity: equipment.category === "BULK" ? quantity : undefined,
      serialNumber: equipment.category === "SERIALIZED" ? serialNumber : undefined,
      notes,
      createdBy: req.user.id,
    });

    res.status(201).json(purchase);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// 📌 Get purchase history with filters (date, base, equipmentType)
exports.getPurchases = async (req, res) => {
  try {
    const { startDate, endDate, baseId, equipmentTypeId } = req.query;

    let filter = { type: "PURCHASE" };

    if (baseId) filter.base = baseId;
    if (equipmentTypeId) filter.equipmentType = equipmentTypeId;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const purchases = await Movement.find(filter)
      .populate("base", "name")
      .populate("equipmentType", "name category unit")
      .populate("createdBy", "name email role")
      .sort({ createdAt: -1 });

    res.json(purchases);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
