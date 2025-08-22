const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const {authorizeRoles} = require("../middleware/rbac");
const { addPurchase, getPurchases } = require("../controllers/purchaseController");

// Only ADMIN & LOGISTICS_OFFICER can record purchases
router.post("/", authMiddleware, authorizeRoles("ADMIN", "LOGISTICS_OFFICER"), addPurchase);

// All roles can view purchase history, but filtered by base for commanders
router.get("/", authMiddleware, getPurchases);

module.exports = router;
