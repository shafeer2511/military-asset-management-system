const Movement = require("../models/Movement");
const Assignment = require("../models/Assignment");
const EquipmentType = require("../models/EquipmentType");

// ✅ Transfer Report: Group all TRANSFER_OUT movements by fromBase and toBase
exports.getTransferReport = async (req, res) => {
  try {
    const transfers = await Movement.aggregate([
      { $match: { type: "TRANSFER_OUT" } }, // since we modelled as TRANSFER_OUT
      {
        $group: {
          _id: { from: "$fromBase", to: "$toBase", equipment: "$equipmentType" },
          total: { $sum: "$quantity" },
        },
      },
    ]);

    const report = await Promise.all(
      transfers.map(async (t) => {
        const equipment = await EquipmentType.findById(t._id.equipment);
        return {
          fromBase: t._id.from || "Unknown",   // base is now a string
          toBase: t._id.to || "Unknown",
          equipmentType: equipment?.name || "Unknown",
          total: t.total,
        };
      })
    );

    res.json(report);
  } catch (err) {
    console.error("Error generating transfer report:", err);
    res.status(500).json({ msg: err.message });
  }
};

// ✅ Assignment Report: Group assignments by base and equipment type
exports.getAssignmentReport = async (req, res) => {
  try {
    const assignments = await Assignment.aggregate([
      {
        $group: {
          _id: { base: "$base", equipment: "$equipmentType" },
          total: { $sum: "$quantity" },
        },
      },
    ]);

    const report = await Promise.all(
      assignments.map(async (a) => {
        const equipment = await EquipmentType.findById(a._id.equipment);
        return {
          base: a._id.base || "Unknown",       // base is now a string
          equipmentType: equipment?.name || "Unknown",
          total: a.total,
        };
      })
    );

    res.json(report);
  } catch (err) {
    console.error("Error generating assignment report:", err);
    res.status(500).json({ msg: err.message });
  }
};

// ✅ Distribution Report: Group PURCHASE movements by base
exports.getDistributionReport = async (req, res) => {
  try {
    const purchases = await Movement.aggregate([
      { $match: { type: "PURCHASE" } }, // filter only purchases
      {
        $group: {
          _id: "$base",
          total: { $sum: "$quantity" },
        },
      },
    ]);

    const report = purchases.map((p) => ({
      base: p._id || "Unknown",   // base is a string now
      total: p.total,
    }));

    res.json(report);
  } catch (err) {
    console.error("Error generating distribution report:", err);
    res.status(500).json({ msg: err.message });
  }
};
