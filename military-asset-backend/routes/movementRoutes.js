const express = require("express");
const router = express.Router();
const movementController = require("../controllers/movementController");
const authMiddleware = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/rbac");

// Create new movement
router.post(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN", "LOGISTICS_OFFICER"),
  movementController.createMovement
);

// Get all movements
router.get(
  "/",
  authMiddleware,
  authorizeRoles("ADMIN", "LOGISTICS_OFFICER", "BASE_COMMANDER"),
  movementController.getMovements
);

// Get single movement by ID
router.get(
  "/:id",
  authMiddleware,
  authorizeRoles("ADMIN", "LOGISTICS_OFFICER", "BASE_COMMANDER"),
  movementController.getMovementById
);

// Delete movement
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("ADMIN"),
  movementController.deleteMovement
);

module.exports = router;
